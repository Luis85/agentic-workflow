---
number: 259
kind: pull-request
type: pull-request
type_locked: false
title: "feat(workflow): add issues/ folder with GitHub sync and drift check"
aliases:
  - "feat(workflow): add issues/ folder with GitHub sync and drift check"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/259
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-03T12:26:15Z
updated_at: 2026-05-03T17:50:19Z
closed_at: 2026-05-03T17:50:18Z
comments_count: 13
events_count: 23
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-03T17:50:18Z
merge_commit_sha: 92991c2015af51aaf02d2bba5095a1ea446eabdf
base_ref: main
head_ref: feat/issues-folder-sync
review_count: 27
review_comments_count: 37
commit_count: 16
changed_files: 38
additions: 1556
deletions: 61
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(workflow): add issues/ folder with GitHub sync and drift check

Source: https://github.com/Luis85/agentic-workflow/pull/259

## Body

## Summary

- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`
- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder
- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)
- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)
- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)

## Changed surfaces

| Surface | Change |
|---|---|
| `issues/README.md` | new — folder entry point |
| `templates/issue-template.md` | new — blank issue with full frontmatter schema |
| `scripts/check-issues.ts` | new — drift/frontmatter check |
| `scripts/sync-issues.ts` | new — GitHub pull sync |
| `.claude/commands/spec/start.md` | step 5 creates issue file |
| `docs/adr/0030-*.md` | new ADR |
| `docs/sink.md` | layout + ownership + Issues sub-tree section |
| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |
| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |
| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |
| `tools/automation-registry.yml` | two new entries |
| `package.json` | two new scripts |

## Test plan

- [x] `npm run verify` passes green (17 files changed, 17 checks pass)
- [x] `npm run check:issues` can be run standalone
- [x] ADR-0030 accepted, ADR index regenerated
- [x] `INTAKE_FOLDERS` test updated to include `issues`
- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created
- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4366198642

- Author: Luis85
- Created: 2026-05-03T12:44:50Z
- Updated: 2026-05-03T12:44:50Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366198642

## Second push — stage-gate handoff + sync-issues bug fixes

**Commit:** b5a1fa0

### What changed

**All 11 stage commands** (`.claude/commands/spec/*.md`) now include:
- **Pre-stage gate** (before spawning specialist): if no open PR exists and `gh` is available, ask the user whether to create a draft PR first.
- **Post-stage gate** (after updating workflow-state.md): update `issues/<number>-<slug>.md` (`stage`, `roadmap_status`, `updated_at`), push the branch, mark PR ready for review.
- `implement.md` has a note that pre-gate runs on the *first* task only; post-gate runs when *all* tasks are done.

**`scripts/sync-issues.ts`** — 3 bugs fixed:
1. **Milestone false-positive**: `null !== "null"` caused spurious writes every sync. Now normalizes both sides to `null | string`.
2. **Cancelled guard**: sync now preserves `cancelled` status; can no longer auto-overwrite a locally-cancelled issue.
3. **YAML quoting**: values containing `:`, `#`, spaces, brackets, or `"` are now quoted; embedded `"` are escaped.

**`docs/specorator.md`** — new `§3.0 Stage-gate handoff` section added that all 11 commands reference.

All 270 tests pass; `npm run verify` green.

### Comment 4366222793

- Author: Luis85
- Created: 2026-05-03T12:58:13Z
- Updated: 2026-05-03T12:58:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366222793

## Third push — Codex P1/P2 fixes

**Commit:** 2c3b20d

### Findings addressed

**P1 — Pagination (sync-issues.ts):** Replaced `gh issue list --limit 200` with per-issue `gh issue view <n>` fetches. Script now collects all local issue numbers in a first pass, then fetches exactly those issues — no cap regardless of repo size. Missing or deleted GitHub issues resolve to `null` gracefully.

**P2 — check-issues missing nullable keys:** Added `NULLABLE_FRONTMATTER_KEYS` = `[issue_number, github_url, labels, milestone, assignees]`. These keys must exist in the frontmatter but are allowed to be `null` (valid pre-push state). Files missing the key entirely now fail validation.

**P1 — retro.md stage value:** Changed `stage: retro` → `stage: learning` to match `VALID_STAGES` in `check-issues.ts`. Previous value would have caused `check:issues` to hard-fail after every Stage 11 completion.

**Stale P2 — Milestone null comparison:** Already fixed in the previous push (b5a1fa0). Current code normalizes both sides to `null | string` before comparing.

`npm run verify` green (270 tests pass).

### Comment 4366233624

- Author: Luis85
- Created: 2026-05-03T13:03:53Z
- Updated: 2026-05-03T13:03:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366233624

## Fourth push — auth check fix

**Commit:** add1401

**P1 — Unauthenticated gh session (new finding):** `ghAvailable()` now calls both `gh --version` and `gh auth status`. Unauthenticated sessions fail fast with a specific message: `` `gh` is not authenticated — run `gh auth login` ``. Previously, auth failures silently fell through to per-issue fetches, which all threw and were treated as "not found", leaving local metadata stale with a zero exit code.

All previous findings remain addressed (see prior comments). `npm run verify` green.

### Comment 4366256954

- Author: Luis85
- Created: 2026-05-03T13:16:08Z
- Updated: 2026-05-03T13:16:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366256954

## Fifth push — round 3 fixes

**Commit:** 5506cfc

**P1 — fetchGitHubIssue swallows all errors:** `fetchGitHubIssue` now parses stderr to distinguish genuine 404s (`could not resolve / no issues match / not found`) from API, network, permission, and rate-limit failures. Only true 404s return `null`; everything else re-throws and aborts the run with a clear message via the new try/catch at the call site.

**P2 — `spec` not canonical:** `VALID_STAGES` in `check-issues.ts` corrected from `"spec"` to `"specification"` to match the authoritative enum in `scripts/lib/workflow-schema.ts`. Issue files with `stage: specification` (mirroring `workflow-state.md`) will now pass validation.

**P1 (stale) — ghAvailable unauthenticated:** already fixed in add1401 (fourth push).

`npm run verify` green.

### Comment 4366279613

- Author: Luis85
- Created: 2026-05-03T13:28:21Z
- Updated: 2026-05-03T13:28:21Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366279613

## Sixth push — round 4 fixes

**Commit:** f7f4cf1

**P2 — Nullable key type validation (`check-issues.ts`):** Added explicit type checks for all 5 nullable fields:
- `issue_number`: must be `number | null` — string `"123"` now fails
- `labels`, `assignees`: must be `array | null` — bare string `bug` now fails
- `milestone`, `github_url`: must be `string | null`

Files with wrong types now hard-fail `check:issues`, matching the documented "hard-fail on malformed frontmatter" guarantee and making them visible before `sync:issues` silently skips them.

**P2 — `spec` in README stage table (`issues/README.md`):** Roadmap status table corrected: `spec` → `specification` to match `VALID_STAGES` (fixed in prior push).

**Stale findings:** P1 API failure distinction (5506cfc) and P2 specification stage (5506cfc) both already addressed.

`npm run verify` green.

### Comment 4366303764

- Author: Luis85
- Created: 2026-05-03T13:40:40Z
- Updated: 2026-05-03T13:40:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366303764

@codex review

Pushed follow-up `0f21532bbbe1718d6db3b309eb08300d2b349698` and resolved the addressed review threads. Local verification: `npm run verify` green.

### Comment 4366322308

- Author: Luis85
- Created: 2026-05-03T13:50:51Z
- Updated: 2026-05-03T13:50:51Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366322308

@codex review

Pushed `e57a3e7` to address the required frontmatter scalar-type finding and resolve merge conflicts by merging `origin/main`. Local verification: `npm run verify` green.

### Comment 4366349665

- Author: Luis85
- Created: 2026-05-03T14:05:24Z
- Updated: 2026-05-03T14:05:24Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366349665

@codex review

Pushed `f026a90` to address the latest review: `stage: spec` is accepted as documented, and issue array frontmatter serialization now escapes quoted characters. Local verification: `npm run verify` green.

### Comment 4366375007

- Author: Luis85
- Created: 2026-05-03T14:18:20Z
- Updated: 2026-05-03T14:18:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366375007

@codex review

Pushed `63d42caf69846edb74ee9bbcad605f13c4eb69a4` to address the latest review: transport-style `could not resolve` errors now fail `sync:issues` instead of being treated as missing GitHub issues, and `check:issues` accepts quoted bracketed scalar strings in required fields. Local verification: `npm run verify` green.

### Comment 4366390895

- Author: Luis85
- Created: 2026-05-03T14:26:35Z
- Updated: 2026-05-03T14:26:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366390895

@codex review

Pushed `abd5c8b4e34c4bee183cbfbd73bdc075bf773eb3` to address the latest review: missing-issue detection is now limited to concrete issue-not-found responses, and quoted flow arrays now parse labels with embedded commas correctly. Local verification: `npm run verify` green.

### Comment 4366400061

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-03T14:31:18Z
- Updated: 2026-05-03T14:31:18Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366400061

Codex Review: Didn't find any major issues. Delightful!

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Comment 4366777798

- Author: Luis85
- Created: 2026-05-03T17:45:19Z
- Updated: 2026-05-03T17:45:19Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366777798

@codex review

Pushed `00cf594` to address the final 4 Codex P2s from the last two review rounds:

1. **P2 — Decode escaped labels before drift comparison** (`scripts/lib/repo.ts`): `parseYamlScalar` now unescapes `\"` → `"` and `\\` → `\` in double-quoted strings; labels with embedded quotes no longer cause false drift on every sync.

2. **P2 — `issue_number: 0` rejection** (`scripts/check-issues.ts`): `check:issues` now hard-fails when `issue_number` is a non-positive integer.

3. **P2 — ISO date enforcement** (`scripts/check-issues.ts`): `created_at` and `updated_at` are now validated against `/^\d{4}-\d{2}-\d{2}$/`; non-ISO values hard-fail.

4. **P2 — Filename numeric prefix vs. `issue_number`** (`scripts/check-issues.ts`): `check:issues` now cross-validates the `<number>` part of `issues/<number>-<slug>.md` against the `issue_number` frontmatter field.

Local verification: `npm run verify` green (281 tests pass).

### Comment 4366784568

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-03T17:48:15Z
- Updated: 2026-05-03T17:48:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366784568

Codex Review: Didn't find any major issues. Already looking forward to the next diff.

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
    "id": 25110504600,
    "node_id": "HRDE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LPkmA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110504600",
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
    "created_at": "2026-05-03T17:50:19Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110504383,
    "node_id": "CE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LPjvw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110504383",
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
    "created_at": "2026-05-03T17:50:18Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110504372,
    "node_id": "ME_lADOSNUxQM8AAAABBJQ-As8AAAAF2LPjtA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110504372",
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
    "commit_id": "92991c2015af51aaf02d2bba5095a1ea446eabdf",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/92991c2015af51aaf02d2bba5095a1ea446eabdf",
    "created_at": "2026-05-03T17:50:18Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110484387,
    "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LOVow",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110484387",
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
    "created_at": "2026-05-03T17:48:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110484380,
    "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LOVnA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110484380",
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
    "created_at": "2026-05-03T17:48:17Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110453711,
    "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LMdzw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110453711",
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
    "created_at": "2026-05-03T17:45:21Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25110453697,
    "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LMdwQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110453697",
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
    "created_at": "2026-05-03T17:45:20Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25109549964,
    "node_id": "REFE_lADOSNUxQM8AAAABBJQ-As8AAAAF2KVTjA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109549964",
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
    "commit_id": "bf4d6e04a2ad837003a14376c6b7175755ec117f",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/bf4d6e04a2ad837003a14376c6b7175755ec117f",
    "created_at": "2026-05-03T16:22:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25108331778,
    "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JK9Ag",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108331778",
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
    "created_at": "2026-05-03T14:31:19Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25108331766,
    "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JK89g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108331766",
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
    "created_at": "2026-05-03T14:31:19Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25108280755,
    "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JH1sw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108280755",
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
    "created_at": "2026-05-03T14:26:37Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25108280742,
    "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JH1pg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108280742",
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
    "created_at": "2026-05-03T14:26:37Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25108188620,
    "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JCNzA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108188620",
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
    "created_at": "2026-05-03T14:18:22Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25108188607,
    "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JCNvw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108188607",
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
    "created_at": "2026-05-03T14:18:22Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25108041336,
    "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2I5OeA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108041336",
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
    "created_at": "2026-05-03T14:05:26Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25108041303,
    "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2I5OVw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108041303",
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
    "created_at": "2026-05-03T14:05:25Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107881267,
    "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2IvdMw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107881267",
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
    "created_at": "2026-05-03T13:50:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107881257,
    "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2IvdKQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107881257",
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
    "created_at": "2026-05-03T13:50:53Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107770315,
    "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2Ioryw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107770315",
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
    "created_at": "2026-05-03T13:40:42Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107770303,
    "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2Iorvw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107770303",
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
    "created_at": "2026-05-03T13:40:41Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107507272,
    "node_id": "REFE_lADOSNUxQM8AAAABBJQ-As8AAAAF2IYoSA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107507272",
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
    "commit_id": "5506cfc56549a9792e735de56ff6d804b9021b22",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5506cfc56549a9792e735de56ff6d804b9021b22",
    "created_at": "2026-05-03T13:15:58Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107371916,
    "node_id": "REFE_lADOSNUxQM8AAAABBJQ-As8AAAAF2IQXjA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107371916",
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
    "commit_id": "add140142c8047ac24089d08cb44bd56d592bc5b",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/add140142c8047ac24089d08cb44bd56d592bc5b",
    "created_at": "2026-05-03T13:03:44Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25107306722,
    "node_id": "REFE_lADOSNUxQM8AAAABBJQ-As8AAAAF2IMY4g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107306722",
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
    "commit_id": "2c3b20d440b0b04bd13a3bdc13ca6942477a6912",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/2c3b20d440b0b04bd13a3bdc13ca6942477a6912",
    "created_at": "2026-05-03T12:58:02Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
      "id": 4371791362,
      "node_id": "PR_kwDOSNUxQM7XxY4j",
      "number": 259,
      "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
      "comments": 13,
      "created_at": "2026-05-03T12:26:15Z",
      "updated_at": "2026-05-03T17:50:19Z",
      "closed_at": "2026-05-03T17:50:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
        "merged_at": "2026-05-03T17:50:18Z"
      },
      "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4216302143

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 59ffdf91c10095a7cb31f04d8514e4e148e01639
- Submitted: 2026-05-03T12:28:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216302143


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `59ffdf91c1`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216320729

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: b5a1fa07a108eb6163456fb0dd52bd143b9d60a1
- Submitted: 2026-05-03T12:47:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216320729


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `b5a1fa07a1`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216333843

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 2c3b20d440b0b04bd13a3bdc13ca6942477a6912
- Submitted: 2026-05-03T13:01:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216333843


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `2c3b20d440`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216340004

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: add140142c8047ac24089d08cb44bd56d592bc5b
- Submitted: 2026-05-03T13:08:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216340004


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `add140142c`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216350466

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 5506cfc56549a9792e735de56ff6d804b9021b22
- Submitted: 2026-05-03T13:20:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216350466


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `5506cfc565`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216362495

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: f7f4cf16f6e087e2c409f10c8ff5812bc0e02272
- Submitted: 2026-05-03T13:33:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216362495


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `f7f4cf16f6`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216368889

- Author: Luis85
- State: COMMENTED
- Commit: 0f21532bbbe1718d6db3b309eb08300d2b349698
- Submitted: 2026-05-03T13:40:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216368889

_No body._

### Review 4216368914

- Author: Luis85
- State: COMMENTED
- Commit: 0f21532bbbe1718d6db3b309eb08300d2b349698
- Submitted: 2026-05-03T13:40:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216368914

_No body._

### Review 4216374565

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 0f21532bbbe1718d6db3b309eb08300d2b349698
- Submitted: 2026-05-03T13:46:19Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216374565


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `0f21532bbb`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216378711

- Author: Luis85
- State: COMMENTED
- Commit: e57a3e77b95d64f124ff649240f857ab3c08af86
- Submitted: 2026-05-03T13:50:49Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216378711

_No body._

### Review 4216382178

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: e57a3e77b95d64f124ff649240f857ab3c08af86
- Submitted: 2026-05-03T13:54:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216382178


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `e57a3e77b9`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216392879

- Author: Luis85
- State: COMMENTED
- Commit: f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a
- Submitted: 2026-05-03T14:05:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216392879

_No body._

### Review 4216392909

- Author: Luis85
- State: COMMENTED
- Commit: f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a
- Submitted: 2026-05-03T14:05:21Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216392909

_No body._

### Review 4216396394

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a
- Submitted: 2026-05-03T14:08:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216396394


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `f026a90d0a`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216405003

- Author: Luis85
- State: COMMENTED
- Commit: 63d42caf69846edb74ee9bbcad605f13c4eb69a4
- Submitted: 2026-05-03T14:18:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216405003

_No body._

### Review 4216405094

- Author: Luis85
- State: COMMENTED
- Commit: 63d42caf69846edb74ee9bbcad605f13c4eb69a4
- Submitted: 2026-05-03T14:18:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216405094

_No body._

### Review 4216409580

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 63d42caf69846edb74ee9bbcad605f13c4eb69a4
- Submitted: 2026-05-03T14:22:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216409580


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `63d42caf69`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216413126

- Author: Luis85
- State: COMMENTED
- Commit: abd5c8b4e34c4bee183cbfbd73bdc075bf773eb3
- Submitted: 2026-05-03T14:26:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216413126

_No body._

### Review 4216413212

- Author: Luis85
- State: COMMENTED
- Commit: abd5c8b4e34c4bee183cbfbd73bdc075bf773eb3
- Submitted: 2026-05-03T14:26:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216413212

_No body._

### Review 4216541867

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: bf4d6e04a2ad837003a14376c6b7175755ec117f
- Submitted: 2026-05-03T16:29:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216541867


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `bf4d6e04a2`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216560245

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 3af6b809197a15ecc9f89651510a124aad9f6737
- Submitted: 2026-05-03T16:50:37Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216560245


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `3af6b80919`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216595551

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: dc803f68e785b7c1fb11007648c04c0ec9393c01
- Submitted: 2026-05-03T17:05:48Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216595551


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `dc803f68e7`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216626839

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 85a0039024c8fa2261729209f2aa547eec235955
- Submitted: 2026-05-03T17:37:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216626839


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `85a0039024`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4216634499

- Author: Luis85
- State: COMMENTED
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Submitted: 2026-05-03T17:44:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634499

_No body._

### Review 4216634540

- Author: Luis85
- State: COMMENTED
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Submitted: 2026-05-03T17:44:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634540

_No body._

### Review 4216634654

- Author: Luis85
- State: COMMENTED
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Submitted: 2026-05-03T17:45:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634654

_No body._

### Review 4216634665

- Author: Luis85
- State: COMMENTED
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Submitted: 2026-05-03T17:45:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634665

_No body._

## Review Comments

### Review Comment 3178109221

- Author: chatgpt-codex-connector[bot]
- Path: scripts/sync-issues.ts
- Line: 62
- Commit: b5a1fa07a108eb6163456fb0dd52bd143b9d60a1
- Created: 2026-05-03T12:28:35Z
- Updated: 2026-05-03T12:28:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178109221

```diff
@@ -0,0 +1,218 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): boolean {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function fetchGitHubIssues(): Map<number, GitHubIssue> {
+  const raw = execSync(
+    "gh issue list --json number,title,state,labels,milestone,assignees,url --limit 200 --state all",
+    { encoding: "utf8" },
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Fetch all issue pages before syncing local mirrors**

`sync:issues` claims to reconcile every `issues/<n>-<slug>.md`, but `gh issue list` is hard-capped to 200 items here, so repositories with more than 200 issues will silently miss older issue numbers and mark those files as “not found,” leaving local roadmap metadata stale. The GitHub CLI `--limit` flag is a maximum fetch count, not an “all pages” mode, so this needs pagination or per-issue lookup to avoid drift.

Useful? React with 👍 / 👎.

### Review Comment 3178109222

- Author: chatgpt-codex-connector[bot]
- Path: scripts/sync-issues.ts
- Line: 176
- Commit: 59ffdf91c10095a7cb31f04d8514e4e148e01639
- Created: 2026-05-03T12:28:35Z
- Updated: 2026-05-03T12:28:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178109222

```diff
@@ -0,0 +1,218 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): boolean {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function fetchGitHubIssues(): Map<number, GitHubIssue> {
+  const raw = execSync(
+    "gh issue list --json number,title,state,labels,milestone,assignees,url --limit 200 --state all",
+    { encoding: "utf8" },
+  );
+  const issues: GitHubIssue[] = JSON.parse(raw);
+  return new Map(issues.map((i) => [i.number, i]));
+}
+
+function deriveRoadmapStatus(ghState: string, labels: string[]): string {
+  if (labels.includes("shipped") || labels.includes("released")) return "shipped";
+  if (labels.includes("in-review") || labels.includes("review")) return "in-review";
+  if (labels.includes("in-progress") || labels.includes("wip")) return "in-progress";
+  if (ghState === "CLOSED") return "shipped";
+  return "planned";
+}
+
+function today(): string {
+  return new Date().toISOString().slice(0, 10);
+}
+
+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {
+  let result = raw;
+  for (const [key, value] of Object.entries(patches)) {
+    const serialized =
+      value === null
+        ? "null"
+        : Array.isArray(value)
+          ? value.length === 0
+            ? "[]"
+            : `[${(value as string[]).map((v) => `"${v}"`).join(", ")}]`
+          : typeof value === "string"
+            ? value.includes(" ")
+              ? `"${value}"`
+              : value
+            : String(value);
+
+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\s*).*$`, "m");
+    if (linePattern.test(result)) {
+      result = result.replace(linePattern, `$1${serialized}`);
+    }
+  }
+  return result;
+}
+
+function escapeRe(s: string): string {
+  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+}
+
+function rebuildDocument(fm: string, body: string): string {
+  return `---\n${fm}\n---\n${body}`;
+}
+
+const results: { file: string; changes: string[]; skipped?: string }[] = [];
+
+if (!ghAvailable()) {
+  console.error("sync:issues: `gh` CLI not found or not authenticated. Aborting.");
+  process.exit(1);
+}
+
+let ghIssues: Map<number, GitHubIssue>;
+try {
+  ghIssues = fetchGitHubIssues();
+} catch (err) {
+  console.error(`sync:issues: failed to fetch GitHub issues — ${err instanceof Error ? err.message : err}`);
+  process.exit(1);
+}
+
+const issueFiles = walkFiles("issues", (f) => {
+  const base = path.basename(f);
+  return base.endsWith(".md") && base !== "README.md";
+});
+
+for (const filePath of issueFiles) {
+  const rel = relativeToRoot(filePath);
+  const text = readText(filePath);
+  const parsed = extractFrontmatter(text);
+
+  if (!parsed) {
+    results.push({ file: rel, changes: [], skipped: "no frontmatter" });
+    continue;
+  }
+
+  const data = parseSimpleYaml(parsed.raw);
+  const issueNumber = typeof data["issue_number"] === "number" ? data["issue_number"] : null;
+
+  if (!issueNumber) {
+    results.push({ file: rel, changes: [], skipped: "issue_number is null (not yet pushed to GitHub)" });
+    continue;
+  }
+
+  const gh = ghIssues.get(issueNumber);
+  if (!gh) {
+    results.push({ file: rel, changes: [], skipped: `GitHub issue #${issueNumber} not found in repository` });
+    continue;
+  }
+
+  const labelNames = gh.labels.map((l) => l.name);
+  const newRoadmapStatus = deriveRoadmapStatus(gh.state, labelNames);
+  const newMilestone = gh.milestone?.title ?? null;
+  const newAssignees = gh.assignees.map((a) => a.login);
+
+  const patches: Record<string, unknown> = {};
+  const changes: string[] = [];
+
+  if (data["roadmap_status"] !== newRoadmapStatus) {
+    patches["roadmap_status"] = newRoadmapStatus;
+    changes.push(`roadmap_status: ${data["roadmap_status"]} → ${newRoadmapStatus}`);
+  }
+
+  const currentLabels = Array.isArray(data["labels"]) ? (data["labels"] as string[]) : [];
+  if (JSON.stringify(currentLabels.sort()) !== JSON.stringify(labelNames.sort())) {
+    patches["labels"] = labelNames;
+    changes.push(`labels updated`);
+  }
+
+  if (data["milestone"] !== (newMilestone ?? "null")) {
+    patches["milestone"] = newMilestone;
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Compare milestone against null, not the string "null"**

This comparison treats a real YAML `null` milestone as different from GitHub `null` because it compares to the string `"null"`, so files with `milestone: null` are reported as changed on every sync and get unnecessary rewrites (including `updated_at` churn). That creates persistent false-positive updates even when nothing changed remotely.

Useful? React with 👍 / 👎.

### Review Comment 3178109224

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-issues.ts
- Line: 57
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T12:28:35Z
- Updated: 2026-05-03T12:28:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178109224

```diff
@@ -0,0 +1,156 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "spec",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Validate all required issue frontmatter keys**

`check:issues` is documented as hard-failing malformed/missing required issue frontmatter, but this required-key list omits schema fields like `issue_number`, `github_url`, `labels`, `milestone`, and `assignees`, so files missing those keys still pass validation. In that state, downstream sync behavior becomes inconsistent (for example, missing `issue_number` causes silent skips) while the checker reports no schema error.

Useful? React with 👍 / 👎.

### Review Comment 3178130474

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/spec/retro.md
- Line: 25
- Commit: b5a1fa07a108eb6163456fb0dd52bd143b9d60a1
- Created: 2026-05-03T12:47:04Z
- Updated: 2026-05-03T12:47:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178130474

```diff
@@ -19,6 +20,7 @@ Run **stage 11 — Learning**. Mandatory after every feature, including clean sh
    - actions (each with owner + due),
    - amendments (proposed changes to templates / agents / constitution; each non-trivial change opens an ADR),
    - lessons.
-3. Update `workflow-state.md`: mark `retrospective.md: complete`, set `status: done`.
-4. If amendments touch the kit, the retrospective **drafts** the proposed change inside `retrospective.md` (Actions table); the human (not the agent) sequences any PR against `templates/`, `.claude/agents/`, `docs/quality-framework.md`, or `memory/constitution.md`.
-5. Print closing summary: feature complete; suggest `/spec:start <slug>` for the next feature, plus a list of open action items from the retro.
+4. Update `workflow-state.md`: mark `retrospective.md: complete`, set `status: done`.
+5. If amendments touch the kit, the retrospective **drafts** the proposed change inside `retrospective.md` (Actions table); the human (not the agent) sequences any PR against `templates/`, `.claude/agents/`, `docs/quality-framework.md`, or `memory/constitution.md`.
+6. **Post-stage gate** — see `docs/specorator.md §3.0`: update `issues/<number>-<slug>.md` (`stage: retro`, `roadmap_status: shipped`, `updated_at`), push the branch, and mark the PR ready for review.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Use `learning` stage value in retro issue update**

The post-stage gate here instructs agents to write `stage: retro`, but the issue schema and validator only accept `learning` (see `VALID_STAGES` in `scripts/check-issues.ts`). If users follow this command, `issues/<number>-<slug>.md` becomes invalid and `npm run check:issues` will hard-fail on the next run, creating a workflow-breaking false error at the end of Stage 11.

Useful? React with 👍 / 👎.

### Review Comment 3178146809

- Author: chatgpt-codex-connector[bot]
- Path: scripts/sync-issues.ts
- Line: 53
- Commit: 2c3b20d440b0b04bd13a3bdc13ca6942477a6912
- Created: 2026-05-03T13:01:23Z
- Updated: 2026-05-03T13:01:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178146809

```diff
@@ -0,0 +1,242 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): boolean {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+    return true;
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Fail fast when GitHub CLI is unauthenticated**

`sync:issues` claims it aborts when `gh` is missing **or not authenticated**, but `ghAvailable()` only runs `gh --version`, so unauthenticated sessions pass this gate. In that state, each `gh issue view` call is caught and treated as “not found”, and the script exits successfully with skipped files, silently leaving local issue metadata stale. The `gh auth status` manual states auth issues exit with code 1, so this should be checked up front (instead of swallowing all `gh issue view` errors as missing issues).

Useful? React with 👍 / 👎.

### Review Comment 3178154633

- Author: chatgpt-codex-connector[bot]
- Path: scripts/sync-issues.ts
- Line: 72
- Commit: add140142c8047ac24089d08cb44bd56d592bc5b
- Created: 2026-05-03T13:08:29Z
- Updated: 2026-05-03T13:08:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178154633

```diff
@@ -0,0 +1,248 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch {
+    return null;
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Distinguish API failures from missing GitHub issues**

`fetchGitHubIssue` converts every `gh issue view` failure into `null`, and the caller later reports it as "not found" and exits successfully. Because `gh` uses non-zero exit codes for any command failure, transient API/network failures or permission errors will be misclassified as missing issues, so `sync:issues` can silently skip updates and leave local metadata stale without failing the run.

Useful? React with 👍 / 👎.

### Review Comment 3178154634

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-issues.ts
- Line: 38
- Commit: add140142c8047ac24089d08cb44bd56d592bc5b
- Created: 2026-05-03T13:08:29Z
- Updated: 2026-05-03T13:08:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178154634

```diff
@@ -0,0 +1,172 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "spec",
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Accept `specification` as a valid issue stage**

The validator only allows `spec` here, but the canonical workflow stage enum uses `specification` (e.g., workflow-state templates and schema). If an issue file mirrors `workflow-state.md` as documented, setting `stage: specification` will be treated as invalid and `check:issues` will hard-fail even though the stage value is valid in the lifecycle.

Useful? React with 👍 / 👎.

### Review Comment 3178168806

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-issues.ts
- Line: 122
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T13:20:11Z
- Updated: 2026-05-03T13:20:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178168806

```diff
@@ -0,0 +1,172 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (data[key] === undefined || data[key] === null || data[key] === "") {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
+      }
+    }
+
+    // Nullable key checks (must be present in the file, but null is allowed)
+    for (const key of NULLABLE_FRONTMATTER_KEYS) {
+      if (!(key in data)) {
+        errors.push(`${rel}: missing frontmatter key "${key}" (may be null)`);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Validate issue frontmatter field types in check:issues**

`check:issues` only enforces that nullable keys exist, so malformed values like `issue_number: "123"` or `labels: bug` pass as valid frontmatter. This breaks the script’s documented “hard-fail on malformed frontmatter” guarantee and causes downstream drift because `sync:issues` only syncs files where `issue_number` is a numeric type, silently skipping these malformed files.

Useful? React with 👍 / 👎.

### Review Comment 3178168808

- Author: chatgpt-codex-connector[bot]
- Path: issues/README.md
- Line: 57
- Commit: 5506cfc56549a9792e735de56ff6d804b9021b22
- Created: 2026-05-03T13:20:11Z
- Updated: 2026-05-03T13:20:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178168808

```diff
@@ -0,0 +1,79 @@
+---
+title: "Feature Issues"
+folder: "issues"
+description: "Canonical local mirror of feature issue tracking; one file per issue, synced with GitHub Issues."
+entry_point: true
+---
+
+# Feature Issues
+
+Local mirror of feature issue tracking. One Markdown file per issue, with structured frontmatter that maps to GitHub Issues and tracks roadmap state across the Specorator lifecycle.
+
+## Purpose
+
+- Provides a single queryable source of **roadmap status** (`planned → in-progress → in-review → shipped`) for all features.
+- Mirrors **GitHub Issue metadata** (number, labels, milestone, assignees, URL) locally for offline access and scripting.
+- Enforces that every feature started with `/spec:start` has a named issue record from day one.
+
+## File naming
+
+```
+issues/<number>-<slug>.md
+```
+
+- `<number>` — GitHub Issue number. Use `0` as a placeholder until the GitHub issue is created.
+- `<slug>` — must match the `feature_slug` in the file's frontmatter and the corresponding `specs/<slug>/` directory name.
+
+**Examples:**
+
+```
+issues/42-issues-folder-sync.md
+issues/0-offline-feature-draft.md    # not yet pushed to GitHub
+```
+
+## Frontmatter schema
+
+```yaml
+---
+issue_number: 42            # integer, or null before GitHub creation
+title: "Human-readable title"
+feature_slug: my-feature    # matches specs/my-feature/
+type: feature               # feature | bug | chore | docs
+roadmap_status: planned     # planned | in-progress | in-review | shipped | cancelled
+stage: idea                 # current lifecycle stage (mirrors workflow-state.md current_stage)
+github_url: null            # filled after gh issue create
+labels: []
+milestone: null
+assignees: []
+created_at: YYYY-MM-DD
+updated_at: YYYY-MM-DD
+---
+```
+
+## Roadmap status
+
+| Status | When |
+|---|---|
+| `planned` | stages: idea → research → requirements → design → spec → tasks |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use canonical stage token in issue-stage mapping**

This stage mapping tells users to use `spec`, but the validator in `scripts/check-issues.ts` only accepts `specification`. If users follow this table when updating issue frontmatter, `npm run check:issues` hard-fails with an invalid stage error, blocking the post-stage workflow even though they followed repository docs.

Useful? React with 👍 / 👎.

### Review Comment 3178184209

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-issues.ts
- Line: 106
- Commit: f7f4cf16f6e087e2c409f10c8ff5812bc0e02272
- Created: 2026-05-03T13:33:15Z
- Updated: 2026-05-03T13:33:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178184209

```diff
@@ -0,0 +1,194 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (data[key] === undefined || data[key] === null || data[key] === "") {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Reject blank required frontmatter values**

`check:issues` currently treats required keys as present unless they are `undefined`, `null`, or `""`, but the parser used here turns a blank YAML scalar like `title:` into `{}`; that means malformed files with empty `title`, `feature_slug`, `created_at`, or `updated_at` pass without error even though the script promises to hard-fail malformed frontmatter. I verified this by running `npm run check:issues -- --json` against a temporary issue file containing blank required fields, which exited successfully with no errors.

Useful? React with 👍 / 👎.

### Review Comment 3178184210

- Author: chatgpt-codex-connector[bot]
- Path: docs/specorator.md
- Line: 152
- Commit: f7f4cf16f6e087e2c409f10c8ff5812bc0e02272
- Created: 2026-05-03T13:33:15Z
- Updated: 2026-05-03T13:33:15Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178184210

```diff
@@ -124,6 +124,37 @@ Each stage **consumes inputs**, **produces a defined artifact**, **is owned by o
 
 Quality gates per stage are summarised below; the full Definition of Done lives in [`docs/quality-framework.md`](quality-framework.md).
 
+### 3.0 Stage-gate handoff (applies to every stage)
+
+Every stage command runs two standard phases around the specialist agent's work.
+
+#### Pre-stage gate (before spawning the specialist)
+
+1. Check whether an open PR already exists for the current branch (`gh pr list --head <branch> --state open`).
+2. If no PR exists **and** `gh` is available, ask: **"Create a draft PR now to isolate and document this stage's work? (y/n)"**
+   - Yes → `gh pr create --draft --title "feat(<slug>): [WIP] Stage N — <stage-name>" --body "Closes <github_url from issues/*.md>\n\nStage N: <stage-name>"`. Record the PR URL in `workflow-state.md` hand-off notes.
+   - No → proceed; the user may open the PR manually at any time.
+3. If a PR already exists, print its URL so the user has context.
+
+#### Post-stage gate (after the specialist agent returns and workflow-state.md is updated)
+
+1. **Update the issue file** (`issues/<number>-<slug>.md`):
+   - Set `stage` to the completed stage name.
+   - Update `roadmap_status` using the mapping below.
+   - Set `updated_at` to today.
+2. **Push the branch** (`git push`) so the PR reflects the latest work.
+3. **Mark PR ready for review** (`gh pr ready <PR>`) so reviewers are notified. If no PR exists (user declined at pre-stage), skip this step.
+
+#### `roadmap_status` by stage
+
+| Stage | `roadmap_status` |
+|---|---|
+| idea, research, requirements, design, spec, tasks | `planned` |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use canonical specification stage token in stage map**

This stage map documents `spec` as a valid stage, but `check:issues` only accepts `specification`; since every stage command now points users to `docs/specorator.md §3.0` for post-stage issue updates, following this table can produce `stage: spec` and make `npm run check:issues` fail. Fresh evidence in this commit is the new cross-command gate reference to §3.0, which makes this mismatch directly workflow-breaking rather than an isolated doc typo.

Useful? React with 👍 / 👎.

### Review Comment 3178192517

- Author: Luis85
- Path: scripts/check-issues.ts
- Line: 106
- Commit: f7f4cf16f6e087e2c409f10c8ff5812bc0e02272
- Created: 2026-05-03T13:40:12Z
- Updated: 2026-05-03T13:40:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178192517

```diff
@@ -0,0 +1,194 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (data[key] === undefined || data[key] === null || data[key] === "") {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
```

Fixed in `0f21532bbbe1718d6db3b309eb08300d2b349698`. `check:issues` now treats parser-produced empty objects from blank YAML scalars as missing required values, with a regression test covering blank `title`, `feature_slug`, `created_at`, and `updated_at`. Verified with `npm run verify`.

### Review Comment 3178192543

- Author: Luis85
- Path: docs/specorator.md
- Line: 152
- Commit: f7f4cf16f6e087e2c409f10c8ff5812bc0e02272
- Created: 2026-05-03T13:40:13Z
- Updated: 2026-05-03T13:40:13Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178192543

```diff
@@ -124,6 +124,37 @@ Each stage **consumes inputs**, **produces a defined artifact**, **is owned by o
 
 Quality gates per stage are summarised below; the full Definition of Done lives in [`docs/quality-framework.md`](quality-framework.md).
 
+### 3.0 Stage-gate handoff (applies to every stage)
+
+Every stage command runs two standard phases around the specialist agent's work.
+
+#### Pre-stage gate (before spawning the specialist)
+
+1. Check whether an open PR already exists for the current branch (`gh pr list --head <branch> --state open`).
+2. If no PR exists **and** `gh` is available, ask: **"Create a draft PR now to isolate and document this stage's work? (y/n)"**
+   - Yes → `gh pr create --draft --title "feat(<slug>): [WIP] Stage N — <stage-name>" --body "Closes <github_url from issues/*.md>\n\nStage N: <stage-name>"`. Record the PR URL in `workflow-state.md` hand-off notes.
+   - No → proceed; the user may open the PR manually at any time.
+3. If a PR already exists, print its URL so the user has context.
+
+#### Post-stage gate (after the specialist agent returns and workflow-state.md is updated)
+
+1. **Update the issue file** (`issues/<number>-<slug>.md`):
+   - Set `stage` to the completed stage name.
+   - Update `roadmap_status` using the mapping below.
+   - Set `updated_at` to today.
+2. **Push the branch** (`git push`) so the PR reflects the latest work.
+3. **Mark PR ready for review** (`gh pr ready <PR>`) so reviewers are notified. If no PR exists (user declined at pre-stage), skip this step.
+
+#### `roadmap_status` by stage
+
+| Stage | `roadmap_status` |
+|---|---|
+| idea, research, requirements, design, spec, tasks | `planned` |
```

Fixed in `0f21532bbbe1718d6db3b309eb08300d2b349698`. `docs/specorator.md` now uses the canonical `specification` stage token in the stage-to-roadmap-status map. Verified with `npm run verify`.

### Review Comment 3178199924

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-issues.ts
- Line: 108
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T13:46:19Z
- Updated: 2026-05-03T13:46:19Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178199924

```diff
@@ -0,0 +1,207 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (isMissingRequiredValue(data[key])) {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
+      }
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Validate required issue frontmatter key types**

The required-key loop only checks for presence/non-blank values, so malformed values like `title: []`, `feature_slug: {x: y}`, or `created_at: []` pass without error even though ADR-0030 says malformed issue frontmatter should hard-fail. This lets structurally invalid issue records pass `check:issues` and can break downstream scripts that assume required fields are strings/date scalars.

Useful? React with 👍 / 👎.

### Review Comment 3178205061

- Author: Luis85
- Path: scripts/check-issues.ts
- Line: 108
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T13:50:49Z
- Updated: 2026-05-03T13:50:49Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178205061

```diff
@@ -0,0 +1,207 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (isMissingRequiredValue(data[key])) {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
+      }
```

Fixed in `e57a3e7`. `check:issues` now validates required issue frontmatter fields as string scalars and rejects inline collection-shaped values, with a regression test covering `title: []`, `feature_slug: {x: y}`, and `created_at: []`. I also merged `origin/main` and resolved the ADR index conflict by keeping ADR-0028, ADR-0029, and ADR-0030 in order. Verified with `npm run verify`.

### Review Comment 3178209571

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-issues.ts
- Line: 40
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T13:54:22Z
- Updated: 2026-05-03T13:54:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178209571

```diff
@@ -0,0 +1,219 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Accept documented `stage: spec` value**

`check:issues` currently rejects `stage: spec` because `VALID_STAGES` only allows `specification`. In this same feature, the issue schema documentation uses `spec` as an allowed token, so users following the documented frontmatter can hit a hard failure in `npm run check:issues` even when their file is otherwise valid. Add `spec` (or normalize aliases) so validation matches the published schema.

Useful? React with 👍 / 👎.

### Review Comment 3178209574

- Author: chatgpt-codex-connector[bot]
- Path: scripts/sync-issues.ts
- Line: 115
- Commit: e57a3e77b95d64f124ff649240f857ab3c08af86
- Created: 2026-05-03T13:54:22Z
- Updated: 2026-05-03T13:54:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178209574

```diff
@@ -0,0 +1,263 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  let stderr = "";
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch (err) {
+    const buf = (err as { stderr?: Buffer | string }).stderr;
+    stderr = typeof buf === "string" ? buf : (buf?.toString() ?? "");
+  }
+  // gh exits non-zero for both "issue not found" and API/network failures.
+  // Only treat genuine 404s as null; re-throw everything else so the caller
+  // can abort rather than silently leaving metadata stale.
+  if (/could not resolve|no issues match|not found/i.test(stderr)) {
+    return null;
+  }
+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || "unknown error"}`);
+}
+
+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {
+  const map = new Map<number, GitHubIssue>();
+  for (const n of numbers) {
+    const issue = fetchGitHubIssue(n);
+    if (issue) map.set(n, issue);
+  }
+  return map;
+}
+
+function deriveRoadmapStatus(ghState: string, labels: string[]): string {
+  if (labels.includes("shipped") || labels.includes("released")) return "shipped";
+  if (labels.includes("in-review") || labels.includes("review")) return "in-review";
+  if (labels.includes("in-progress") || labels.includes("wip")) return "in-progress";
+  if (ghState === "CLOSED") return "shipped";
+  return "planned";
+}
+
+function today(): string {
+  return new Date().toISOString().slice(0, 10);
+}
+
+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {
+  let result = raw;
+  for (const [key, value] of Object.entries(patches)) {
+    const serialized =
+      value === null
+        ? "null"
+        : Array.isArray(value)
+          ? value.length === 0
+            ? "[]"
+            : `[${(value as string[]).map((v) => `"${v}"`).join(", ")}]`
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Escape quoted characters in array YAML serialization**

`sync:issues` writes array values by wrapping each item in double quotes without escaping embedded quotes. If a GitHub label contains `"`, the generated frontmatter becomes invalid YAML, which can then break downstream checks/parsing. Escape per-item content before joining so `labels`/`assignees` updates are always syntactically safe.

Useful? React with 👍 / 👎.

### Review Comment 3178223446

- Author: Luis85
- Path: scripts/check-issues.ts
- Line: 40
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T14:05:20Z
- Updated: 2026-05-03T14:05:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178223446

```diff
@@ -0,0 +1,219 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
```

Fixed in `f026a90`. `check:issues` now accepts the documented `stage: spec` alias alongside `specification`, with a regression test proving `stage: spec` has no hard errors. Verified with `npm run verify`.

### Review Comment 3178223473

- Author: Luis85
- Path: scripts/sync-issues.ts
- Line: 115
- Commit: e57a3e77b95d64f124ff649240f857ab3c08af86
- Created: 2026-05-03T14:05:21Z
- Updated: 2026-05-03T14:05:21Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178223473

```diff
@@ -0,0 +1,263 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  let stderr = "";
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch (err) {
+    const buf = (err as { stderr?: Buffer | string }).stderr;
+    stderr = typeof buf === "string" ? buf : (buf?.toString() ?? "");
+  }
+  // gh exits non-zero for both "issue not found" and API/network failures.
+  // Only treat genuine 404s as null; re-throw everything else so the caller
+  // can abort rather than silently leaving metadata stale.
+  if (/could not resolve|no issues match|not found/i.test(stderr)) {
+    return null;
+  }
+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || "unknown error"}`);
+}
+
+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {
+  const map = new Map<number, GitHubIssue>();
+  for (const n of numbers) {
+    const issue = fetchGitHubIssue(n);
+    if (issue) map.set(n, issue);
+  }
+  return map;
+}
+
+function deriveRoadmapStatus(ghState: string, labels: string[]): string {
+  if (labels.includes("shipped") || labels.includes("released")) return "shipped";
+  if (labels.includes("in-review") || labels.includes("review")) return "in-review";
+  if (labels.includes("in-progress") || labels.includes("wip")) return "in-progress";
+  if (ghState === "CLOSED") return "shipped";
+  return "planned";
+}
+
+function today(): string {
+  return new Date().toISOString().slice(0, 10);
+}
+
+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {
+  let result = raw;
+  for (const [key, value] of Object.entries(patches)) {
+    const serialized =
+      value === null
+        ? "null"
+        : Array.isArray(value)
+          ? value.length === 0
+            ? "[]"
+            : `[${(value as string[]).map((v) => `"${v}"`).join(", ")}]`
```

Fixed in `f026a90`. `sync:issues` now uses a shared issue frontmatter serializer that escapes quotes and backslashes inside array items before writing `labels` / `assignees`; added serializer regression tests. Verified with `npm run verify`.

### Review Comment 3178228059

- Author: chatgpt-codex-connector[bot]
- Path: scripts/sync-issues.ts
- Line: 80
- Commit: f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a
- Created: 2026-05-03T14:08:53Z
- Updated: 2026-05-03T14:08:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178228059

```diff
@@ -0,0 +1,249 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+import { serializeIssueFrontmatterValue } from "./lib/issue-frontmatter.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  let stderr = "";
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch (err) {
+    const buf = (err as { stderr?: Buffer | string }).stderr;
+    stderr = typeof buf === "string" ? buf : (buf?.toString() ?? "");
+  }
+  // gh exits non-zero for both "issue not found" and API/network failures.
+  // Only treat genuine 404s as null; re-throw everything else so the caller
+  // can abort rather than silently leaving metadata stale.
+  if (/could not resolve|no issues match|not found/i.test(stderr)) {
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Fail sync on transport errors instead of treating as missing**

The not-found fallback currently matches `could not resolve`, which also appears in DNS/network failures; in those cases `fetchGitHubIssue` returns `null` and the caller reports the issue as missing instead of aborting. That silently skips updates and leaves local metadata stale whenever GitHub is temporarily unreachable, contradicting the intended "re-throw everything else" behavior in the comment above. Limit this branch to true not-found responses and throw on connectivity/API errors.

Useful? React with 👍 / 👎.

### Review Comment 3178228061

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-issues.ts
- Line: 219
- Commit: f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a
- Created: 2026-05-03T14:08:53Z
- Updated: 2026-05-03T14:08:53Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178228061

```diff
@@ -0,0 +1,220 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "spec",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (isMissingRequiredValue(data[key])) {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
+      }
+    }
+
+    // Type validation for required scalar keys
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      const value = data[key];
+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {
+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);
+      }
+    }
+
+    // Nullable key checks (must be present in the file, but null is allowed)
+    for (const key of NULLABLE_FRONTMATTER_KEYS) {
+      if (!(key in data)) {
+        errors.push(`${rel}: missing frontmatter key "${key}" (may be null)`);
+      }
+    }
+
+    // Type validation for nullable keys
+    const issueNum = data["issue_number"];
+    if (issueNum !== null && issueNum !== undefined && typeof issueNum !== "number") {
+      errors.push(`${rel}: issue_number must be an integer or null, got ${JSON.stringify(issueNum)}`);
+    }
+    const labels = data["labels"];
+    if (labels !== null && labels !== undefined && !Array.isArray(labels)) {
+      errors.push(`${rel}: labels must be an array or null, got ${JSON.stringify(labels)}`);
+    }
+    const assignees = data["assignees"];
+    if (assignees !== null && assignees !== undefined && !Array.isArray(assignees)) {
+      errors.push(`${rel}: assignees must be an array or null, got ${JSON.stringify(assignees)}`);
+    }
+    const milestone = data["milestone"];
+    if (milestone !== null && milestone !== undefined && typeof milestone !== "string") {
+      errors.push(`${rel}: milestone must be a string or null, got ${JSON.stringify(milestone)}`);
+    }
+    const githubUrl = data["github_url"];
+    if (githubUrl !== null && githubUrl !== undefined && typeof githubUrl !== "string") {
+      errors.push(`${rel}: github_url must be a string or null, got ${JSON.stringify(githubUrl)}`);
+    }
+
+    // Enum validation
+    const rs = data["roadmap_status"];
+    if (rs !== undefined && rs !== null && !VALID_ROADMAP_STATUSES.has(rs as string)) {
+      errors.push(
+        `${rel}: invalid roadmap_status "${rs}" — must be one of: ${[...VALID_ROADMAP_STATUSES].join(", ")}`,
+      );
+    }
+
+    const t = data["type"];
+    if (t !== undefined && t !== null && !VALID_TYPES.has(t as string)) {
+      errors.push(
+        `${rel}: invalid type "${t}" — must be one of: ${[...VALID_TYPES].join(", ")}`,
+      );
+    }
+
+    const st = data["stage"];
+    if (st !== undefined && st !== null && !VALID_STAGES.has(st as string)) {
+      errors.push(
+        `${rel}: invalid stage "${st}" — must be one of: ${[...VALID_STAGES].join(", ")}`,
+      );
+    }
+
+    const slug = data["feature_slug"];
+    if (slug && typeof slug === "string") {
+      issuesBySrcSlug.set(slug, rel);
+    }
+  }
+}
+
+// 3. Warn for specs without a linked issue
+for (const slug of specSlugs) {
+  if (!issuesBySrcSlug.has(slug)) {
+    warnings.push(
+      `specs/${slug}/ has no linked issue — create issues/0-${slug}.md from templates/issue-template.md`,
+    );
+  }
+}
+
+// Output
+if (wantsJson) {
+  console.log(JSON.stringify({ errors, warnings }, null, 2));
+} else {
+  for (const w of warnings) console.warn(`[warn] check:issues: ${w}`);
+  for (const e of errors) console.error(`[error] check:issues: ${e}`);
+
+  if (errors.length === 0 && warnings.length === 0) {
+    console.log("check:issues: ok");
+  } else if (errors.length === 0) {
+    console.log(`check:issues: ${warnings.length} warning(s) — no hard errors`);
+  }
+}
+
+// Malformed frontmatter = hard fail; missing issues = warn only (exit 0)
+if (errors.length > 0) {
+  process.exit(1);
+}
+
+function isMissingRequiredValue(value: unknown): boolean {
+  return (
+    value === undefined ||
+    value === null ||
+    value === "" ||
+    (isPlainObject(value) && Object.keys(value).length === 0)
+  );
+}
+
+function isPlainObject(value: unknown): value is Record<string, unknown> {
+  return typeof value === "object" && value !== null && !Array.isArray(value);
+}
+
+function isRequiredScalarValue(value: unknown): value is string {
+  return typeof value === "string" && !/^[\[{].*[\]}]$/.test(value.trim());
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Accept bracketed scalar strings in required frontmatter**

The scalar check rejects any string that starts with `[`/`{` and ends with `]`/`}`, so legitimate values like `"[RFC] Improve onboarding"` are treated as non-scalar even though they are valid strings. This causes `check:issues` to hard-fail on valid issue metadata whenever bracketed notation is used in required fields such as `title`.

Useful? React with 👍 / 👎.

### Review Comment 3178239350

- Author: Luis85
- Path: scripts/sync-issues.ts
- Line: 80
- Commit: f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a
- Created: 2026-05-03T14:18:01Z
- Updated: 2026-05-03T14:18:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178239350

```diff
@@ -0,0 +1,249 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+import { serializeIssueFrontmatterValue } from "./lib/issue-frontmatter.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  let stderr = "";
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch (err) {
+    const buf = (err as { stderr?: Buffer | string }).stderr;
+    stderr = typeof buf === "string" ? buf : (buf?.toString() ?? "");
+  }
+  // gh exits non-zero for both "issue not found" and API/network failures.
+  // Only treat genuine 404s as null; re-throw everything else so the caller
+  // can abort rather than silently leaving metadata stale.
+  if (/could not resolve|no issues match|not found/i.test(stderr)) {
```

Fixed in `63d42caf69846edb74ee9bbcad605f13c4eb69a4`. `sync:issues` now uses a narrower missing-issue classifier and no longer treats `could not resolve` transport errors as missing issues; those rethrow and abort the sync. Verified with `npm run verify`.

### Review Comment 3178239442

- Author: Luis85
- Path: scripts/check-issues.ts
- Line: 219
- Commit: f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a
- Created: 2026-05-03T14:18:06Z
- Updated: 2026-05-03T14:18:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178239442

```diff
@@ -0,0 +1,220 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "spec",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (isMissingRequiredValue(data[key])) {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
+      }
+    }
+
+    // Type validation for required scalar keys
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      const value = data[key];
+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {
+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);
+      }
+    }
+
+    // Nullable key checks (must be present in the file, but null is allowed)
+    for (const key of NULLABLE_FRONTMATTER_KEYS) {
+      if (!(key in data)) {
+        errors.push(`${rel}: missing frontmatter key "${key}" (may be null)`);
+      }
+    }
+
+    // Type validation for nullable keys
+    const issueNum = data["issue_number"];
+    if (issueNum !== null && issueNum !== undefined && typeof issueNum !== "number") {
+      errors.push(`${rel}: issue_number must be an integer or null, got ${JSON.stringify(issueNum)}`);
+    }
+    const labels = data["labels"];
+    if (labels !== null && labels !== undefined && !Array.isArray(labels)) {
+      errors.push(`${rel}: labels must be an array or null, got ${JSON.stringify(labels)}`);
+    }
+    const assignees = data["assignees"];
+    if (assignees !== null && assignees !== undefined && !Array.isArray(assignees)) {
+      errors.push(`${rel}: assignees must be an array or null, got ${JSON.stringify(assignees)}`);
+    }
+    const milestone = data["milestone"];
+    if (milestone !== null && milestone !== undefined && typeof milestone !== "string") {
+      errors.push(`${rel}: milestone must be a string or null, got ${JSON.stringify(milestone)}`);
+    }
+    const githubUrl = data["github_url"];
+    if (githubUrl !== null && githubUrl !== undefined && typeof githubUrl !== "string") {
+      errors.push(`${rel}: github_url must be a string or null, got ${JSON.stringify(githubUrl)}`);
+    }
+
+    // Enum validation
+    const rs = data["roadmap_status"];
+    if (rs !== undefined && rs !== null && !VALID_ROADMAP_STATUSES.has(rs as string)) {
+      errors.push(
+        `${rel}: invalid roadmap_status "${rs}" — must be one of: ${[...VALID_ROADMAP_STATUSES].join(", ")}`,
+      );
+    }
+
+    const t = data["type"];
+    if (t !== undefined && t !== null && !VALID_TYPES.has(t as string)) {
+      errors.push(
+        `${rel}: invalid type "${t}" — must be one of: ${[...VALID_TYPES].join(", ")}`,
+      );
+    }
+
+    const st = data["stage"];
+    if (st !== undefined && st !== null && !VALID_STAGES.has(st as string)) {
+      errors.push(
+        `${rel}: invalid stage "${st}" — must be one of: ${[...VALID_STAGES].join(", ")}`,
+      );
+    }
+
+    const slug = data["feature_slug"];
+    if (slug && typeof slug === "string") {
+      issuesBySrcSlug.set(slug, rel);
+    }
+  }
+}
+
+// 3. Warn for specs without a linked issue
+for (const slug of specSlugs) {
+  if (!issuesBySrcSlug.has(slug)) {
+    warnings.push(
+      `specs/${slug}/ has no linked issue — create issues/0-${slug}.md from templates/issue-template.md`,
+    );
+  }
+}
+
+// Output
+if (wantsJson) {
+  console.log(JSON.stringify({ errors, warnings }, null, 2));
+} else {
+  for (const w of warnings) console.warn(`[warn] check:issues: ${w}`);
+  for (const e of errors) console.error(`[error] check:issues: ${e}`);
+
+  if (errors.length === 0 && warnings.length === 0) {
+    console.log("check:issues: ok");
+  } else if (errors.length === 0) {
+    console.log(`check:issues: ${warnings.length} warning(s) — no hard errors`);
+  }
+}
+
+// Malformed frontmatter = hard fail; missing issues = warn only (exit 0)
+if (errors.length > 0) {
+  process.exit(1);
+}
+
+function isMissingRequiredValue(value: unknown): boolean {
+  return (
+    value === undefined ||
+    value === null ||
+    value === "" ||
+    (isPlainObject(value) && Object.keys(value).length === 0)
+  );
+}
+
+function isPlainObject(value: unknown): value is Record<string, unknown> {
+  return typeof value === "object" && value !== null && !Array.isArray(value);
+}
+
+function isRequiredScalarValue(value: unknown): value is string {
+  return typeof value === "string" && !/^[\[{].*[\]}]$/.test(value.trim());
```

Fixed in `63d42caf69846edb74ee9bbcad605f13c4eb69a4`. `check:issues` now accepts quoted bracketed scalar strings such as `"[RFC] ..."` while still rejecting inline object-shaped required values; added regression coverage. Verified with `npm run verify`.

### Review Comment 3178245587

- Author: chatgpt-codex-connector[bot]
- Path: scripts/lib/issue-frontmatter.ts
- Line: 20
- Commit: 63d42caf69846edb74ee9bbcad605f13c4eb69a4
- Created: 2026-05-03T14:22:43Z
- Updated: 2026-05-03T14:22:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178245587

```diff
@@ -0,0 +1,29 @@
+/**
+ * Serialize values for the local issues/ frontmatter mirror.
+ *
+ * The serializer only covers the schema shapes written by sync:issues:
+ * nulls, string arrays, strings, numbers, and booleans.
+ */
+export function serializeIssueFrontmatterValue(value: unknown): string {
+  if (value === null) return "null";
+  if (Array.isArray(value)) {
+    if (value.length === 0) return "[]";
+    return `[${value.map((item) => `"${escapeYamlDoubleQuoted(String(item))}"`).join(", ")}]`;
+  }
+  if (typeof value === "string") {
+    return needsYamlQuoting(value) ? `"${escapeYamlDoubleQuoted(value)}"` : value;
+  }
+  return String(value);
+}
+
+export function isMissingGitHubIssueError(stderr: string): boolean {
+  return /\b(no issues match|not found)\b/i.test(stderr);
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Narrow missing-issue detection to true issue-404 cases**

The `isMissingGitHubIssueError` predicate treats any stderr containing `not found` as a missing issue, which also matches repository/access failures (for example wrong repo context or insufficient token scope). In those cases `sync:issues` will silently skip updates as if issues were deleted instead of failing fast, leaving metadata stale and masking a broken GitHub connection.

Useful? React with 👍 / 👎.

### Review Comment 3178245591

- Author: chatgpt-codex-connector[bot]
- Path: scripts/sync-issues.ts
- Line: 159
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T14:22:43Z
- Updated: 2026-05-03T14:22:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178245591

```diff
@@ -0,0 +1,252 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+import {
+  isMissingGitHubIssueError,
+  serializeIssueFrontmatterValue,
+} from "./lib/issue-frontmatter.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  let stderr = "";
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch (err) {
+    const buf = (err as { stderr?: Buffer | string }).stderr;
+    stderr = typeof buf === "string" ? buf : (buf?.toString() ?? "");
+  }
+  // gh exits non-zero for both "issue not found" and API/network failures.
+  // Only treat genuine 404s as null; re-throw everything else so the caller
+  // can abort rather than silently leaving metadata stale.
+  if (isMissingGitHubIssueError(stderr)) {
+    return null;
+  }
+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || "unknown error"}`);
+}
+
+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {
+  const map = new Map<number, GitHubIssue>();
+  for (const n of numbers) {
+    const issue = fetchGitHubIssue(n);
+    if (issue) map.set(n, issue);
+  }
+  return map;
+}
+
+function deriveRoadmapStatus(ghState: string, labels: string[]): string {
+  if (labels.includes("shipped") || labels.includes("released")) return "shipped";
+  if (labels.includes("in-review") || labels.includes("review")) return "in-review";
+  if (labels.includes("in-progress") || labels.includes("wip")) return "in-progress";
+  if (ghState === "CLOSED") return "shipped";
+  return "planned";
+}
+
+function today(): string {
+  return new Date().toISOString().slice(0, 10);
+}
+
+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {
+  let result = raw;
+  for (const [key, value] of Object.entries(patches)) {
+    const serialized = serializeIssueFrontmatterValue(value);
+
+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\s*).*$`, "m");
+    if (linePattern.test(result)) {
+      result = result.replace(linePattern, `$1${serialized}`);
+    }
+  }
+  return result;
+}
+
+function escapeRe(s: string): string {
+  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+}
+
+function rebuildDocument(fm: string, body: string): string {
+  return `---\n${fm}\n---\n${body}`;
+}
+
+const results: { file: string; changes: string[]; skipped?: string }[] = [];
+
+const ghCheck = ghAvailable();
+if (!ghCheck.ok) {
+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);
+  process.exit(1);
+}
+
+const issueFiles = walkFiles("issues", (f) => {
+  const base = path.basename(f);
+  return base.endsWith(".md") && base !== "README.md";
+});
+
+// First pass: collect issue numbers referenced by local files.
+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };
+const fileMetas: FileMeta[] = [];
+const issueNumbers: number[] = [];
+
+for (const filePath of issueFiles) {
+  const rel = relativeToRoot(filePath);
+  const text = readText(filePath);
+  const parsed = extractFrontmatter(text);
+  if (!parsed) {
+    results.push({ file: rel, changes: [], skipped: "no frontmatter" });
+    continue;
+  }
+  const data = parseSimpleYaml(parsed.raw);
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Avoid flow-array parsing for labels with embedded commas**

`sync:issues` parses frontmatter via `parseSimpleYaml`, which splits flow arrays on commas without respecting quotes. If a GitHub label contains a comma (valid on GitHub), a stored value like `["priority,high"]` is read back as two labels, causing false drift and repeated rewrites on every sync run.

Useful? React with 👍 / 👎.

### Review Comment 3178250438

- Author: Luis85
- Path: scripts/lib/issue-frontmatter.ts
- Line: 20
- Commit: 63d42caf69846edb74ee9bbcad605f13c4eb69a4
- Created: 2026-05-03T14:26:20Z
- Updated: 2026-05-03T14:26:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178250438

```diff
@@ -0,0 +1,29 @@
+/**
+ * Serialize values for the local issues/ frontmatter mirror.
+ *
+ * The serializer only covers the schema shapes written by sync:issues:
+ * nulls, string arrays, strings, numbers, and booleans.
+ */
+export function serializeIssueFrontmatterValue(value: unknown): string {
+  if (value === null) return "null";
+  if (Array.isArray(value)) {
+    if (value.length === 0) return "[]";
+    return `[${value.map((item) => `"${escapeYamlDoubleQuoted(String(item))}"`).join(", ")}]`;
+  }
+  if (typeof value === "string") {
+    return needsYamlQuoting(value) ? `"${escapeYamlDoubleQuoted(value)}"` : value;
+  }
+  return String(value);
+}
+
+export function isMissingGitHubIssueError(stderr: string): boolean {
+  return /\b(no issues match|not found)\b/i.test(stderr);
```

Fixed in `abd5c8b4e34c4bee183cbfbd73bdc075bf773eb3`. `isMissingGitHubIssueError` now matches the concrete `gh issue view` missing-issue GraphQL message and issue-specific not-found wording, while leaving generic repository/access `not found` errors to abort the sync. Verified with `npm run verify`.

### Review Comment 3178250537

- Author: Luis85
- Path: scripts/sync-issues.ts
- Line: 159
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T14:26:25Z
- Updated: 2026-05-03T14:26:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178250537

```diff
@@ -0,0 +1,252 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+import {
+  isMissingGitHubIssueError,
+  serializeIssueFrontmatterValue,
+} from "./lib/issue-frontmatter.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  let stderr = "";
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch (err) {
+    const buf = (err as { stderr?: Buffer | string }).stderr;
+    stderr = typeof buf === "string" ? buf : (buf?.toString() ?? "");
+  }
+  // gh exits non-zero for both "issue not found" and API/network failures.
+  // Only treat genuine 404s as null; re-throw everything else so the caller
+  // can abort rather than silently leaving metadata stale.
+  if (isMissingGitHubIssueError(stderr)) {
+    return null;
+  }
+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || "unknown error"}`);
+}
+
+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {
+  const map = new Map<number, GitHubIssue>();
+  for (const n of numbers) {
+    const issue = fetchGitHubIssue(n);
+    if (issue) map.set(n, issue);
+  }
+  return map;
+}
+
+function deriveRoadmapStatus(ghState: string, labels: string[]): string {
+  if (labels.includes("shipped") || labels.includes("released")) return "shipped";
+  if (labels.includes("in-review") || labels.includes("review")) return "in-review";
+  if (labels.includes("in-progress") || labels.includes("wip")) return "in-progress";
+  if (ghState === "CLOSED") return "shipped";
+  return "planned";
+}
+
+function today(): string {
+  return new Date().toISOString().slice(0, 10);
+}
+
+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {
+  let result = raw;
+  for (const [key, value] of Object.entries(patches)) {
+    const serialized = serializeIssueFrontmatterValue(value);
+
+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\s*).*$`, "m");
+    if (linePattern.test(result)) {
+      result = result.replace(linePattern, `$1${serialized}`);
+    }
+  }
+  return result;
+}
+
+function escapeRe(s: string): string {
+  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+}
+
+function rebuildDocument(fm: string, body: string): string {
+  return `---\n${fm}\n---\n${body}`;
+}
+
+const results: { file: string; changes: string[]; skipped?: string }[] = [];
+
+const ghCheck = ghAvailable();
+if (!ghCheck.ok) {
+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);
+  process.exit(1);
+}
+
+const issueFiles = walkFiles("issues", (f) => {
+  const base = path.basename(f);
+  return base.endsWith(".md") && base !== "README.md";
+});
+
+// First pass: collect issue numbers referenced by local files.
+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };
+const fileMetas: FileMeta[] = [];
+const issueNumbers: number[] = [];
+
+for (const filePath of issueFiles) {
+  const rel = relativeToRoot(filePath);
+  const text = readText(filePath);
+  const parsed = extractFrontmatter(text);
+  if (!parsed) {
+    results.push({ file: rel, changes: [], skipped: "no frontmatter" });
+    continue;
+  }
+  const data = parseSimpleYaml(parsed.raw);
```

Fixed in `abd5c8b4e34c4bee183cbfbd73bdc075bf773eb3`. `parseSimpleYaml` now splits flow arrays with quote awareness, so values like `["priority,high"]` parse as one label and do not cause repeated sync drift; added regression coverage. Verified with `npm run verify`.

### Review Comment 3178410937

- Author: chatgpt-codex-connector[bot]
- Path: scripts/sync-issues.ts
- Line: 176
- Commit: bf4d6e04a2ad837003a14376c6b7175755ec117f
- Created: 2026-05-03T16:29:46Z
- Updated: 2026-05-03T16:29:46Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178410937

```diff
@@ -0,0 +1,254 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+import {
+  isMissingGitHubIssueError,
+  serializeIssueFrontmatterValue,
+} from "./lib/issue-frontmatter.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  let stderr = "";
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch (err) {
+    const buf = (err as { stderr?: Buffer | string }).stderr;
+    stderr = typeof buf === "string" ? buf : (buf?.toString() ?? "");
+  }
+  // gh exits non-zero for both "issue not found" and API/network failures.
+  // Only treat genuine 404s as null; re-throw everything else so the caller
+  // can abort rather than silently leaving metadata stale.
+  if (isMissingGitHubIssueError(stderr)) {
+    return null;
+  }
+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || "unknown error"}`);
+}
+
+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {
+  const map = new Map<number, GitHubIssue>();
+  for (const n of numbers) {
+    const issue = fetchGitHubIssue(n);
+    if (issue) map.set(n, issue);
+  }
+  return map;
+}
+
+function deriveRoadmapStatus(ghState: string, labels: string[]): string {
+  if (labels.includes("shipped") || labels.includes("released")) return "shipped";
+  if (labels.includes("in-review") || labels.includes("review")) return "in-review";
+  if (labels.includes("in-progress") || labels.includes("wip")) return "in-progress";
+  // CLOSED without a shipped/released label means won't-fix, duplicate, or not-planned —
+  // map to "cancelled" so a closed-not-shipped issue doesn't become "shipped" on next sync.
+  if (ghState === "CLOSED") return "cancelled";
+  return "planned";
+}
+
+function today(): string {
+  return new Date().toISOString().slice(0, 10);
+}
+
+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {
+  let result = raw;
+  for (const [key, value] of Object.entries(patches)) {
+    const serialized = serializeIssueFrontmatterValue(value);
+
+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\s*).*$`, "m");
+    if (linePattern.test(result)) {
+      result = result.replace(linePattern, `$1${serialized}`);
+    }
+  }
+  return result;
+}
+
+function escapeRe(s: string): string {
+  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+}
+
+function rebuildDocument(fm: string, body: string): string {
+  return `---\n${fm}\n---\n${body}`;
+}
+
+const results: { file: string; changes: string[]; skipped?: string }[] = [];
+
+const ghCheck = ghAvailable();
+if (!ghCheck.ok) {
+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);
+  process.exit(1);
+}
+
+const issueFiles = walkFiles("issues", (f) => {
+  const base = path.basename(f);
+  return base.endsWith(".md") && base !== "README.md";
+});
+
+// First pass: collect issue numbers referenced by local files.
+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };
+const fileMetas: FileMeta[] = [];
+const issueNumbers: number[] = [];
+
+for (const filePath of issueFiles) {
+  const rel = relativeToRoot(filePath);
+  const text = readText(filePath);
+  const parsed = extractFrontmatter(text);
+  if (!parsed) {
+    results.push({ file: rel, changes: [], skipped: "no frontmatter" });
+    continue;
+  }
+  const data = parseSimpleYaml(parsed.raw);
+  const issueNumber = typeof data["issue_number"] === "number" ? data["issue_number"] : null;
+  fileMetas.push({ filePath, rel, parsed, data, issueNumber });
+  if (issueNumber) issueNumbers.push(issueNumber);
+}
+
+// Second pass: fetch exactly the issues referenced locally (no pagination limit).
+let ghIssues: Map<number, GitHubIssue>;
+try {
+  ghIssues = fetchGitHubIssues(issueNumbers);
+} catch (err) {
+  console.error(`sync:issues: ${err instanceof Error ? err.message : err}`);
+  process.exit(1);
+}
+
+for (const { filePath, rel, parsed, data, issueNumber } of fileMetas) {
+  if (!issueNumber) {
+    results.push({ file: rel, changes: [], skipped: "issue_number is null (not yet pushed to GitHub)" });
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Check `issue_number` against null, not truthiness**

The sync loop treats any falsy `issue_number` as "not yet pushed" (`!issueNumber`), so a numeric `0` is silently skipped instead of being surfaced as invalid metadata. Because `check:issues` currently accepts any numeric `issue_number`, a file with `issue_number: 0` will pass validation but never sync, leaving roadmap metadata stale without a hard failure. Compare explicitly to `null`/`undefined` here (and/or reject `0` in validation) so malformed placeholders cannot be silently ignored.

Useful? React with 👍 / 👎.

### Review Comment 3178435624

- Author: chatgpt-codex-connector[bot]
- Path: scripts/sync-issues.ts
- Line: 225
- Commit: 3af6b809197a15ecc9f89651510a124aad9f6737
- Created: 2026-05-03T16:50:37Z
- Updated: 2026-05-03T16:50:37Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178435624

```diff
@@ -0,0 +1,254 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0031 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+import {
+  isMissingGitHubIssueError,
+  serializeIssueFrontmatterValue,
+} from "./lib/issue-frontmatter.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  let stderr = "";
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch (err) {
+    const buf = (err as { stderr?: Buffer | string }).stderr;
+    stderr = typeof buf === "string" ? buf : (buf?.toString() ?? "");
+  }
+  // gh exits non-zero for both "issue not found" and API/network failures.
+  // Only treat genuine 404s as null; re-throw everything else so the caller
+  // can abort rather than silently leaving metadata stale.
+  if (isMissingGitHubIssueError(stderr)) {
+    return null;
+  }
+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || "unknown error"}`);
+}
+
+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {
+  const map = new Map<number, GitHubIssue>();
+  for (const n of numbers) {
+    const issue = fetchGitHubIssue(n);
+    if (issue) map.set(n, issue);
+  }
+  return map;
+}
+
+function deriveRoadmapStatus(ghState: string, labels: string[]): string {
+  if (labels.includes("shipped") || labels.includes("released")) return "shipped";
+  if (labels.includes("in-review") || labels.includes("review")) return "in-review";
+  if (labels.includes("in-progress") || labels.includes("wip")) return "in-progress";
+  // CLOSED without a shipped/released label means won't-fix, duplicate, or not-planned —
+  // map to "cancelled" so a closed-not-shipped issue doesn't become "shipped" on next sync.
+  if (ghState === "CLOSED") return "cancelled";
+  return "planned";
+}
+
+function today(): string {
+  return new Date().toISOString().slice(0, 10);
+}
+
+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {
+  let result = raw;
+  for (const [key, value] of Object.entries(patches)) {
+    const serialized = serializeIssueFrontmatterValue(value);
+
+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\s*).*$`, "m");
+    if (linePattern.test(result)) {
+      result = result.replace(linePattern, `$1${serialized}`);
+    }
+  }
+  return result;
+}
+
+function escapeRe(s: string): string {
+  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+}
+
+function rebuildDocument(fm: string, body: string): string {
+  return `---\n${fm}\n---\n${body}`;
+}
+
+const results: { file: string; changes: string[]; skipped?: string }[] = [];
+
+const ghCheck = ghAvailable();
+if (!ghCheck.ok) {
+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);
+  process.exit(1);
+}
+
+const issueFiles = walkFiles("issues", (f) => {
+  const base = path.basename(f);
+  return base.endsWith(".md") && base !== "README.md";
+});
+
+// First pass: collect issue numbers referenced by local files.
+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };
+const fileMetas: FileMeta[] = [];
+const issueNumbers: number[] = [];
+
+for (const filePath of issueFiles) {
+  const rel = relativeToRoot(filePath);
+  const text = readText(filePath);
+  const parsed = extractFrontmatter(text);
+  if (!parsed) {
+    results.push({ file: rel, changes: [], skipped: "no frontmatter" });
+    continue;
+  }
+  const data = parseSimpleYaml(parsed.raw);
+  const issueNumber = typeof data["issue_number"] === "number" ? data["issue_number"] : null;
+  fileMetas.push({ filePath, rel, parsed, data, issueNumber });
+  if (issueNumber !== null && issueNumber > 0) issueNumbers.push(issueNumber);
+}
+
+// Second pass: fetch exactly the issues referenced locally (no pagination limit).
+let ghIssues: Map<number, GitHubIssue>;
+try {
+  ghIssues = fetchGitHubIssues(issueNumbers);
+} catch (err) {
+  console.error(`sync:issues: ${err instanceof Error ? err.message : err}`);
+  process.exit(1);
+}
+
+for (const { filePath, rel, parsed, data, issueNumber } of fileMetas) {
+  if (issueNumber === null || issueNumber === 0) {
+    results.push({ file: rel, changes: [], skipped: "issue_number is null or 0 (not yet pushed to GitHub)" });
+    continue;
+  }
+
+  const gh = ghIssues.get(issueNumber);
+  if (!gh) {
+    results.push({ file: rel, changes: [], skipped: `GitHub issue #${issueNumber} not found in repository` });
+    continue;
+  }
+
+  const labelNames = gh.labels.map((l) => l.name);
+  const newRoadmapStatus = deriveRoadmapStatus(gh.state, labelNames);
+  const newMilestone = gh.milestone?.title ?? null;
+  const newAssignees = gh.assignees.map((a) => a.login);
+
+  const patches: Record<string, unknown> = {};
+  const changes: string[] = [];
+
+  const currentStatus = data["roadmap_status"] as string | undefined;
+  if (currentStatus === "cancelled") {
+    // preserve manual cancellation; sync cannot un-cancel a locally closed issue
+  } else if (currentStatus !== newRoadmapStatus) {
+    patches["roadmap_status"] = newRoadmapStatus;
+    changes.push(`roadmap_status: ${currentStatus} → ${newRoadmapStatus}`);
+  }
+
+  const currentLabels = Array.isArray(data["labels"]) ? (data["labels"] as string[]) : [];
+  if (JSON.stringify(currentLabels.sort()) !== JSON.stringify(labelNames.sort())) {
+    patches["labels"] = labelNames;
+    changes.push(`labels updated`);
+  }
+
+  const currentMilestone = data["milestone"] === "null" || data["milestone"] === null
+    ? null
+    : (data["milestone"] as string | undefined) ?? null;
+  if (currentMilestone !== newMilestone) {
+    patches["milestone"] = newMilestone;
+    changes.push(`milestone: ${currentMilestone} → ${newMilestone}`);
+  }
+
+  const currentAssignees = Array.isArray(data["assignees"]) ? (data["assignees"] as string[]) : [];
+  if (JSON.stringify(currentAssignees.sort()) !== JSON.stringify(newAssignees.sort())) {
+    patches["assignees"] = newAssignees;
+    changes.push(`assignees updated`);
+  }
+
+  if (!data["github_url"] || data["github_url"] === "null") {
+    patches["github_url"] = gh.url;
+    changes.push(`github_url set`);
+  }
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Refresh github_url whenever remote URL differs**

This branch only sets `github_url` when the field is empty, so `sync:issues` leaves stale URLs untouched after repo renames, transfers, or issue moves. In those scenarios the local mirror no longer reflects GitHub’s current canonical URL even though the script is meant to reconcile metadata from `gh issue view`; compare against `gh.url` and patch on mismatch, not just on null/missing values.

Useful? React with 👍 / 👎.

### Review Comment 3178435627

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-issues.ts
- Line: 197
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T16:50:37Z
- Updated: 2026-05-03T16:50:37Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178435627

```diff
@@ -0,0 +1,220 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0031 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+// "specification" is canonical (matches workflow-state-template.md and specorator.md §3.0).
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (isMissingRequiredValue(data[key])) {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
+      }
+    }
+
+    // Type validation for required scalar keys
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      const value = data[key];
+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {
+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);
+      }
+    }
+
+    // Nullable key checks (must be present in the file, but null is allowed)
+    for (const key of NULLABLE_FRONTMATTER_KEYS) {
+      if (!(key in data)) {
+        errors.push(`${rel}: missing frontmatter key "${key}" (may be null)`);
+      }
+    }
+
+    // Type validation for nullable keys
+    const issueNum = data["issue_number"];
+    if (issueNum !== null && issueNum !== undefined && typeof issueNum !== "number") {
+      errors.push(`${rel}: issue_number must be an integer or null, got ${JSON.stringify(issueNum)}`);
+    }
+    const labels = data["labels"];
+    if (labels !== null && labels !== undefined && !Array.isArray(labels)) {
+      errors.push(`${rel}: labels must be an array or null, got ${JSON.stringify(labels)}`);
+    }
+    const assignees = data["assignees"];
+    if (assignees !== null && assignees !== undefined && !Array.isArray(assignees)) {
+      errors.push(`${rel}: assignees must be an array or null, got ${JSON.stringify(assignees)}`);
+    }
+    const milestone = data["milestone"];
+    if (milestone !== null && milestone !== undefined && typeof milestone !== "string") {
+      errors.push(`${rel}: milestone must be a string or null, got ${JSON.stringify(milestone)}`);
+    }
+    const githubUrl = data["github_url"];
+    if (githubUrl !== null && githubUrl !== undefined && typeof githubUrl !== "string") {
+      errors.push(`${rel}: github_url must be a string or null, got ${JSON.stringify(githubUrl)}`);
+    }
+
+    // Enum validation
+    const rs = data["roadmap_status"];
+    if (rs !== undefined && rs !== null && !VALID_ROADMAP_STATUSES.has(rs as string)) {
+      errors.push(
+        `${rel}: invalid roadmap_status "${rs}" — must be one of: ${[...VALID_ROADMAP_STATUSES].join(", ")}`,
+      );
+    }
+
+    const t = data["type"];
+    if (t !== undefined && t !== null && !VALID_TYPES.has(t as string)) {
+      errors.push(
+        `${rel}: invalid type "${t}" — must be one of: ${[...VALID_TYPES].join(", ")}`,
+      );
+    }
+
+    const st = data["stage"];
+    if (st !== undefined && st !== null && !VALID_STAGES.has(st as string)) {
+      errors.push(
+        `${rel}: invalid stage "${st}" — must be one of: ${[...VALID_STAGES].join(", ")}`,
+      );
+    }
+
+    const slug = data["feature_slug"];
+    if (slug && typeof slug === "string") {
+      issuesBySrcSlug.set(slug, rel);
+    }
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Validate issue filename matches frontmatter identifiers**

The checker trusts `feature_slug` from frontmatter without verifying it against the `<number>-<slug>.md` filename, so malformed files can pass hard validation while pointing to the wrong feature/issue identity. That allows silent drift (e.g., `issues/42-a.md` containing `feature_slug: b`) where missing-link warnings and sync behavior are computed from conflicting identifiers instead of failing fast on an invalid issue record.

Useful? React with 👍 / 👎.

### Review Comment 3178464743

- Author: chatgpt-codex-connector[bot]
- Path: scripts/sync-issues.ts
- Line: 203
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T17:05:49Z
- Updated: 2026-05-03T17:05:49Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178464743

```diff
@@ -0,0 +1,258 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0031 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+import {
+  isMissingGitHubIssueError,
+  serializeIssueFrontmatterValue,
+} from "./lib/issue-frontmatter.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  let stderr = "";
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch (err) {
+    const buf = (err as { stderr?: Buffer | string }).stderr;
+    stderr = typeof buf === "string" ? buf : (buf?.toString() ?? "");
+  }
+  // gh exits non-zero for both "issue not found" and API/network failures.
+  // Only treat genuine 404s as null; re-throw everything else so the caller
+  // can abort rather than silently leaving metadata stale.
+  if (isMissingGitHubIssueError(stderr)) {
+    return null;
+  }
+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || "unknown error"}`);
+}
+
+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {
+  const map = new Map<number, GitHubIssue>();
+  for (const n of numbers) {
+    const issue = fetchGitHubIssue(n);
+    if (issue) map.set(n, issue);
+  }
+  return map;
+}
+
+function deriveRoadmapStatus(ghState: string, labels: string[]): string {
+  if (labels.includes("shipped") || labels.includes("released")) return "shipped";
+  if (labels.includes("in-review") || labels.includes("review")) return "in-review";
+  if (labels.includes("in-progress") || labels.includes("wip")) return "in-progress";
+  // CLOSED without a shipped/released label means won't-fix, duplicate, or not-planned —
+  // map to "cancelled" so a closed-not-shipped issue doesn't become "shipped" on next sync.
+  if (ghState === "CLOSED") return "cancelled";
+  return "planned";
+}
+
+function today(): string {
+  return new Date().toISOString().slice(0, 10);
+}
+
+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {
+  let result = raw;
+  for (const [key, value] of Object.entries(patches)) {
+    const serialized = serializeIssueFrontmatterValue(value);
+
+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\s*).*$`, "m");
+    if (linePattern.test(result)) {
+      result = result.replace(linePattern, `$1${serialized}`);
+    }
+  }
+  return result;
+}
+
+function escapeRe(s: string): string {
+  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+}
+
+function rebuildDocument(fm: string, body: string): string {
+  return `---\n${fm}\n---\n${body}`;
+}
+
+const results: { file: string; changes: string[]; skipped?: string }[] = [];
+
+const ghCheck = ghAvailable();
+if (!ghCheck.ok) {
+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);
+  process.exit(1);
+}
+
+const issueFiles = walkFiles("issues", (f) => {
+  const base = path.basename(f);
+  return base.endsWith(".md") && base !== "README.md";
+});
+
+// First pass: collect issue numbers referenced by local files.
+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };
+const fileMetas: FileMeta[] = [];
+const issueNumbers: number[] = [];
+
+for (const filePath of issueFiles) {
+  const rel = relativeToRoot(filePath);
+  const text = readText(filePath);
+  const parsed = extractFrontmatter(text);
+  if (!parsed) {
+    results.push({ file: rel, changes: [], skipped: "no frontmatter" });
+    continue;
+  }
+  const data = parseSimpleYaml(parsed.raw);
+  const issueNumber = typeof data["issue_number"] === "number" ? data["issue_number"] : null;
+  fileMetas.push({ filePath, rel, parsed, data, issueNumber });
+  if (issueNumber !== null && issueNumber > 0) issueNumbers.push(issueNumber);
+}
+
+// Second pass: fetch exactly the issues referenced locally (no pagination limit).
+let ghIssues: Map<number, GitHubIssue>;
+try {
+  ghIssues = fetchGitHubIssues(issueNumbers);
+} catch (err) {
+  console.error(`sync:issues: ${err instanceof Error ? err.message : err}`);
+  process.exit(1);
+}
+
+for (const { filePath, rel, parsed, data, issueNumber } of fileMetas) {
+  if (issueNumber === null || issueNumber === 0) {
+    results.push({ file: rel, changes: [], skipped: "issue_number is null or 0 (not yet pushed to GitHub)" });
+    continue;
+  }
+
+  const gh = ghIssues.get(issueNumber);
+  if (!gh) {
+    results.push({ file: rel, changes: [], skipped: `GitHub issue #${issueNumber} not found in repository` });
+    continue;
+  }
+
+  const labelNames = gh.labels.map((l) => l.name);
+  const newRoadmapStatus = deriveRoadmapStatus(gh.state, labelNames);
+  const newMilestone = gh.milestone?.title ?? null;
+  const newAssignees = gh.assignees.map((a) => a.login);
+
+  const patches: Record<string, unknown> = {};
+  const changes: string[] = [];
+
+  const currentStatus = data["roadmap_status"] as string | undefined;
+  if (currentStatus === "cancelled") {
+    // preserve manual cancellation; sync cannot un-cancel a locally closed issue
+  } else if (currentStatus !== newRoadmapStatus) {
+    patches["roadmap_status"] = newRoadmapStatus;
+    changes.push(`roadmap_status: ${currentStatus} → ${newRoadmapStatus}`);
+  }
+
+  const currentLabels = Array.isArray(data["labels"]) ? (data["labels"] as string[]) : [];
+  if (JSON.stringify(currentLabels.sort()) !== JSON.stringify(labelNames.sort())) {
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Decode escaped label values before comparing drift**

The label drift check compares `currentLabels` directly against GitHub label names, but labels are written using `serializeIssueFrontmatterValue` with escaped quotes/backslashes and then read back via `parseSimpleYaml`, which does not unescape those sequences. For labels containing `"` or `\`, every sync run will see a false mismatch, rewrite `labels`, and churn `updated_at` indefinitely even when GitHub has not changed. This makes `sync:issues` non-idempotent for valid GitHub label names containing quote or backslash characters.

Useful? React with 👍 / 👎.

### Review Comment 3178505362

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-issues.ts
- Line: 116
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T17:37:41Z
- Updated: 2026-05-03T17:37:41Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178505362

```diff
@@ -0,0 +1,232 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0031 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+// "specification" is canonical (matches workflow-state-template.md and specorator.md §3.0).
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (isMissingRequiredValue(data[key])) {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
+      }
+    }
+
+    // Type validation for required scalar keys
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      const value = data[key];
+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {
+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);
+      }
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Enforce ISO dates for issue timestamp fields**

`check:issues` currently validates `created_at` and `updated_at` only as generic string scalars, so values like `created_at: someday` or `updated_at: 05/03/2026` pass even though the documented schema requires `YYYY-MM-DD`. This allows malformed issue metadata to pass the hard-fail gate and undermines date-based consistency in the local issue mirror.

Useful? React with 👍 / 👎.

### Review Comment 3178505363

- Author: chatgpt-codex-connector[bot]
- Path: scripts/check-issues.ts
- Line: 188
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T17:37:41Z
- Updated: 2026-05-03T17:37:41Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178505363

```diff
@@ -0,0 +1,232 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0031 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+// "specification" is canonical (matches workflow-state-template.md and specorator.md §3.0).
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (isMissingRequiredValue(data[key])) {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
+      }
+    }
+
+    // Type validation for required scalar keys
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      const value = data[key];
+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {
+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);
+      }
+    }
+
+    // Nullable key checks (must be present in the file, but null is allowed)
+    for (const key of NULLABLE_FRONTMATTER_KEYS) {
+      if (!(key in data)) {
+        errors.push(`${rel}: missing frontmatter key "${key}" (may be null)`);
+      }
+    }
+
+    // Type validation for nullable keys
+    const issueNum = data["issue_number"];
+    if (issueNum !== null && issueNum !== undefined && typeof issueNum !== "number") {
+      errors.push(`${rel}: issue_number must be an integer or null, got ${JSON.stringify(issueNum)}`);
+    }
+    const labels = data["labels"];
+    if (labels !== null && labels !== undefined && !Array.isArray(labels)) {
+      errors.push(`${rel}: labels must be an array or null, got ${JSON.stringify(labels)}`);
+    }
+    const assignees = data["assignees"];
+    if (assignees !== null && assignees !== undefined && !Array.isArray(assignees)) {
+      errors.push(`${rel}: assignees must be an array or null, got ${JSON.stringify(assignees)}`);
+    }
+    const milestone = data["milestone"];
+    if (milestone !== null && milestone !== undefined && typeof milestone !== "string") {
+      errors.push(`${rel}: milestone must be a string or null, got ${JSON.stringify(milestone)}`);
+    }
+    const githubUrl = data["github_url"];
+    if (githubUrl !== null && githubUrl !== undefined && typeof githubUrl !== "string") {
+      errors.push(`${rel}: github_url must be a string or null, got ${JSON.stringify(githubUrl)}`);
+    }
+
+    // Enum validation
+    const rs = data["roadmap_status"];
+    if (rs !== undefined && rs !== null && !VALID_ROADMAP_STATUSES.has(rs as string)) {
+      errors.push(
+        `${rel}: invalid roadmap_status "${rs}" — must be one of: ${[...VALID_ROADMAP_STATUSES].join(", ")}`,
+      );
+    }
+
+    const t = data["type"];
+    if (t !== undefined && t !== null && !VALID_TYPES.has(t as string)) {
+      errors.push(
+        `${rel}: invalid type "${t}" — must be one of: ${[...VALID_TYPES].join(", ")}`,
+      );
+    }
+
+    const st = data["stage"];
+    if (st !== undefined && st !== null && !VALID_STAGES.has(st as string)) {
+      errors.push(
+        `${rel}: invalid stage "${st}" — must be one of: ${[...VALID_STAGES].join(", ")}`,
+      );
+    }
+
+    const slug = data["feature_slug"];
+    if (slug && typeof slug === "string") {
+      // Cross-validate: slug in frontmatter must match the slug in the filename (<number>-<slug>.md).
+      const basename = path.basename(filePath, ".md");
+      const dashIndex = basename.indexOf("-");
+      const fileSlug = dashIndex >= 0 ? basename.slice(dashIndex + 1) : basename;
+      if (slug !== fileSlug) {
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Verify filename issue number matches frontmatter**

The checker validates only the slug portion of `issues/<number>-<slug>.md` and never verifies that the numeric filename prefix matches `issue_number`. A file like `issues/42-foo.md` with `issue_number: 99` will pass, but `sync:issues` uses frontmatter and will reconcile the wrong remote issue while humans read the filename as authoritative, creating silent identity drift.

Useful? React with 👍 / 👎.

### Review Comment 3178514027

- Author: Luis85
- Path: scripts/sync-issues.ts
- Line: 176
- Commit: bf4d6e04a2ad837003a14376c6b7175755ec117f
- Created: 2026-05-03T17:44:56Z
- Updated: 2026-05-03T17:44:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514027

```diff
@@ -0,0 +1,254 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+import {
+  isMissingGitHubIssueError,
+  serializeIssueFrontmatterValue,
+} from "./lib/issue-frontmatter.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  let stderr = "";
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch (err) {
+    const buf = (err as { stderr?: Buffer | string }).stderr;
+    stderr = typeof buf === "string" ? buf : (buf?.toString() ?? "");
+  }
+  // gh exits non-zero for both "issue not found" and API/network failures.
+  // Only treat genuine 404s as null; re-throw everything else so the caller
+  // can abort rather than silently leaving metadata stale.
+  if (isMissingGitHubIssueError(stderr)) {
+    return null;
+  }
+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || "unknown error"}`);
+}
+
+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {
+  const map = new Map<number, GitHubIssue>();
+  for (const n of numbers) {
+    const issue = fetchGitHubIssue(n);
+    if (issue) map.set(n, issue);
+  }
+  return map;
+}
+
+function deriveRoadmapStatus(ghState: string, labels: string[]): string {
+  if (labels.includes("shipped") || labels.includes("released")) return "shipped";
+  if (labels.includes("in-review") || labels.includes("review")) return "in-review";
+  if (labels.includes("in-progress") || labels.includes("wip")) return "in-progress";
+  // CLOSED without a shipped/released label means won't-fix, duplicate, or not-planned —
+  // map to "cancelled" so a closed-not-shipped issue doesn't become "shipped" on next sync.
+  if (ghState === "CLOSED") return "cancelled";
+  return "planned";
+}
+
+function today(): string {
+  return new Date().toISOString().slice(0, 10);
+}
+
+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {
+  let result = raw;
+  for (const [key, value] of Object.entries(patches)) {
+    const serialized = serializeIssueFrontmatterValue(value);
+
+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\s*).*$`, "m");
+    if (linePattern.test(result)) {
+      result = result.replace(linePattern, `$1${serialized}`);
+    }
+  }
+  return result;
+}
+
+function escapeRe(s: string): string {
+  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+}
+
+function rebuildDocument(fm: string, body: string): string {
+  return `---\n${fm}\n---\n${body}`;
+}
+
+const results: { file: string; changes: string[]; skipped?: string }[] = [];
+
+const ghCheck = ghAvailable();
+if (!ghCheck.ok) {
+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);
+  process.exit(1);
+}
+
+const issueFiles = walkFiles("issues", (f) => {
+  const base = path.basename(f);
+  return base.endsWith(".md") && base !== "README.md";
+});
+
+// First pass: collect issue numbers referenced by local files.
+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };
+const fileMetas: FileMeta[] = [];
+const issueNumbers: number[] = [];
+
+for (const filePath of issueFiles) {
+  const rel = relativeToRoot(filePath);
+  const text = readText(filePath);
+  const parsed = extractFrontmatter(text);
+  if (!parsed) {
+    results.push({ file: rel, changes: [], skipped: "no frontmatter" });
+    continue;
+  }
+  const data = parseSimpleYaml(parsed.raw);
+  const issueNumber = typeof data["issue_number"] === "number" ? data["issue_number"] : null;
+  fileMetas.push({ filePath, rel, parsed, data, issueNumber });
+  if (issueNumber) issueNumbers.push(issueNumber);
+}
+
+// Second pass: fetch exactly the issues referenced locally (no pagination limit).
+let ghIssues: Map<number, GitHubIssue>;
+try {
+  ghIssues = fetchGitHubIssues(issueNumbers);
+} catch (err) {
+  console.error(`sync:issues: ${err instanceof Error ? err.message : err}`);
+  process.exit(1);
+}
+
+for (const { filePath, rel, parsed, data, issueNumber } of fileMetas) {
+  if (!issueNumber) {
+    results.push({ file: rel, changes: [], skipped: "issue_number is null (not yet pushed to GitHub)" });
```

Fixed in `00cf594`. `check:issues` now rejects `issue_number: 0` as invalid (must be a positive integer or null); sync skips it with an explicit message. Verified with `npm run verify`.

### Review Comment 3178514082

- Author: Luis85
- Path: scripts/sync-issues.ts
- Line: 203
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T17:44:59Z
- Updated: 2026-05-03T17:44:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514082

```diff
@@ -0,0 +1,258 @@
+/**
+ * Pull-only GitHub Issues sync.
+ *
+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the
+ * GitHub API via `gh issue list`, and updates the local frontmatter with:
+ *   - roadmap_status (derived from GitHub state + labels)
+ *   - labels, milestone, assignees
+ *   - github_url
+ *   - updated_at
+ *
+ * Does NOT create new local files for GitHub issues that have no local mirror.
+ * Does NOT push changes to GitHub (pull-only per ADR-0031 §4).
+ *
+ * Requirements:
+ *   - `gh` CLI installed and authenticated with read access to the repository.
+ *   - Repository must be a GitHub-hosted remote.
+ *
+ * Usage:
+ *   npm run sync:issues
+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing
+ *   npm run sync:issues -- --json      # emit JSON summary
+ */
+
+import { execSync } from "node:child_process";
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+  writeText,
+} from "./lib/repo.js";
+import {
+  isMissingGitHubIssueError,
+  serializeIssueFrontmatterValue,
+} from "./lib/issue-frontmatter.js";
+
+const isDryRun = process.argv.includes("--dry-run");
+const wantsJson = process.argv.includes("--json");
+
+interface GitHubIssue {
+  number: number;
+  title: string;
+  state: string;
+  labels: { name: string }[];
+  milestone: { title: string } | null;
+  assignees: { login: string }[];
+  url: string;
+}
+
+function ghAvailable(): { ok: true } | { ok: false; reason: string } {
+  try {
+    execSync("gh --version", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` CLI not found" };
+  }
+  try {
+    execSync("gh auth status", { stdio: "ignore" });
+  } catch {
+    return { ok: false, reason: "`gh` is not authenticated — run `gh auth login`" };
+  }
+  return { ok: true };
+}
+
+function fetchGitHubIssue(number: number): GitHubIssue | null {
+  let stderr = "";
+  try {
+    const raw = execSync(
+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,
+      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] },
+    );
+    return JSON.parse(raw) as GitHubIssue;
+  } catch (err) {
+    const buf = (err as { stderr?: Buffer | string }).stderr;
+    stderr = typeof buf === "string" ? buf : (buf?.toString() ?? "");
+  }
+  // gh exits non-zero for both "issue not found" and API/network failures.
+  // Only treat genuine 404s as null; re-throw everything else so the caller
+  // can abort rather than silently leaving metadata stale.
+  if (isMissingGitHubIssueError(stderr)) {
+    return null;
+  }
+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || "unknown error"}`);
+}
+
+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {
+  const map = new Map<number, GitHubIssue>();
+  for (const n of numbers) {
+    const issue = fetchGitHubIssue(n);
+    if (issue) map.set(n, issue);
+  }
+  return map;
+}
+
+function deriveRoadmapStatus(ghState: string, labels: string[]): string {
+  if (labels.includes("shipped") || labels.includes("released")) return "shipped";
+  if (labels.includes("in-review") || labels.includes("review")) return "in-review";
+  if (labels.includes("in-progress") || labels.includes("wip")) return "in-progress";
+  // CLOSED without a shipped/released label means won't-fix, duplicate, or not-planned —
+  // map to "cancelled" so a closed-not-shipped issue doesn't become "shipped" on next sync.
+  if (ghState === "CLOSED") return "cancelled";
+  return "planned";
+}
+
+function today(): string {
+  return new Date().toISOString().slice(0, 10);
+}
+
+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {
+  let result = raw;
+  for (const [key, value] of Object.entries(patches)) {
+    const serialized = serializeIssueFrontmatterValue(value);
+
+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\s*).*$`, "m");
+    if (linePattern.test(result)) {
+      result = result.replace(linePattern, `$1${serialized}`);
+    }
+  }
+  return result;
+}
+
+function escapeRe(s: string): string {
+  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+}
+
+function rebuildDocument(fm: string, body: string): string {
+  return `---\n${fm}\n---\n${body}`;
+}
+
+const results: { file: string; changes: string[]; skipped?: string }[] = [];
+
+const ghCheck = ghAvailable();
+if (!ghCheck.ok) {
+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);
+  process.exit(1);
+}
+
+const issueFiles = walkFiles("issues", (f) => {
+  const base = path.basename(f);
+  return base.endsWith(".md") && base !== "README.md";
+});
+
+// First pass: collect issue numbers referenced by local files.
+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };
+const fileMetas: FileMeta[] = [];
+const issueNumbers: number[] = [];
+
+for (const filePath of issueFiles) {
+  const rel = relativeToRoot(filePath);
+  const text = readText(filePath);
+  const parsed = extractFrontmatter(text);
+  if (!parsed) {
+    results.push({ file: rel, changes: [], skipped: "no frontmatter" });
+    continue;
+  }
+  const data = parseSimpleYaml(parsed.raw);
+  const issueNumber = typeof data["issue_number"] === "number" ? data["issue_number"] : null;
+  fileMetas.push({ filePath, rel, parsed, data, issueNumber });
+  if (issueNumber !== null && issueNumber > 0) issueNumbers.push(issueNumber);
+}
+
+// Second pass: fetch exactly the issues referenced locally (no pagination limit).
+let ghIssues: Map<number, GitHubIssue>;
+try {
+  ghIssues = fetchGitHubIssues(issueNumbers);
+} catch (err) {
+  console.error(`sync:issues: ${err instanceof Error ? err.message : err}`);
+  process.exit(1);
+}
+
+for (const { filePath, rel, parsed, data, issueNumber } of fileMetas) {
+  if (issueNumber === null || issueNumber === 0) {
+    results.push({ file: rel, changes: [], skipped: "issue_number is null or 0 (not yet pushed to GitHub)" });
+    continue;
+  }
+
+  const gh = ghIssues.get(issueNumber);
+  if (!gh) {
+    results.push({ file: rel, changes: [], skipped: `GitHub issue #${issueNumber} not found in repository` });
+    continue;
+  }
+
+  const labelNames = gh.labels.map((l) => l.name);
+  const newRoadmapStatus = deriveRoadmapStatus(gh.state, labelNames);
+  const newMilestone = gh.milestone?.title ?? null;
+  const newAssignees = gh.assignees.map((a) => a.login);
+
+  const patches: Record<string, unknown> = {};
+  const changes: string[] = [];
+
+  const currentStatus = data["roadmap_status"] as string | undefined;
+  if (currentStatus === "cancelled") {
+    // preserve manual cancellation; sync cannot un-cancel a locally closed issue
+  } else if (currentStatus !== newRoadmapStatus) {
+    patches["roadmap_status"] = newRoadmapStatus;
+    changes.push(`roadmap_status: ${currentStatus} → ${newRoadmapStatus}`);
+  }
+
+  const currentLabels = Array.isArray(data["labels"]) ? (data["labels"] as string[]) : [];
+  if (JSON.stringify(currentLabels.sort()) !== JSON.stringify(labelNames.sort())) {
```

Fixed in `00cf594`. `parseYamlScalar` now unescapes `\\"` → `"` and `\\` → `\` inside double-quoted strings, so labels with embedded quotes round-trip correctly through serialize→write→parse→compare without false drift. Added regression test in `repo.test.ts`. Verified with `npm run verify`.

### Review Comment 3178514217

- Author: Luis85
- Path: scripts/check-issues.ts
- Line: 116
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T17:45:06Z
- Updated: 2026-05-03T17:45:06Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514217

```diff
@@ -0,0 +1,232 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0031 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+// "specification" is canonical (matches workflow-state-template.md and specorator.md §3.0).
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (isMissingRequiredValue(data[key])) {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
+      }
+    }
+
+    // Type validation for required scalar keys
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      const value = data[key];
+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {
+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);
+      }
```

Fixed in `00cf594`. `check:issues` now validates `created_at` and `updated_at` against `/^\d{4}-\d{2}-\d{2}$/`; values like `05/03/2026` or `someday` hard-fail. Added regression test. Verified with `npm run verify`.

### Review Comment 3178514230

- Author: Luis85
- Path: scripts/check-issues.ts
- Line: 188
- Commit: 00cf5946b64f4a30882c7b6001e7f2a02853de8b
- Created: 2026-05-03T17:45:07Z
- Updated: 2026-05-03T17:45:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514230

```diff
@@ -0,0 +1,232 @@
+/**
+ * Drift check for the issues/ folder.
+ *
+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.
+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.
+ *
+ * This check is intentionally NOT included in `npm run verify` (see ADR-0031 §6).
+ * Run it explicitly: `npm run check:issues`
+ *
+ * Flags:
+ *   --json   Emit structured JSON instead of console output.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import {
+  extractFrontmatter,
+  parseSimpleYaml,
+  readText,
+  relativeToRoot,
+  repoRoot,
+  walkFiles,
+} from "./lib/repo.js";
+
+const VALID_ROADMAP_STATUSES = new Set([
+  "planned",
+  "in-progress",
+  "in-review",
+  "shipped",
+  "cancelled",
+]);
+const VALID_TYPES = new Set(["feature", "bug", "chore", "docs"]);
+// "specification" is canonical (matches workflow-state-template.md and specorator.md §3.0).
+const VALID_STAGES = new Set([
+  "idea",
+  "research",
+  "requirements",
+  "design",
+  "specification",
+  "tasks",
+  "implementation",
+  "testing",
+  "review",
+  "release",
+  "learning",
+  "done",
+]);
+
+const REQUIRED_FRONTMATTER_KEYS = [
+  "title",
+  "feature_slug",
+  "type",
+  "roadmap_status",
+  "stage",
+  "created_at",
+  "updated_at",
+];
+
+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).
+const NULLABLE_FRONTMATTER_KEYS = [
+  "issue_number",
+  "github_url",
+  "labels",
+  "milestone",
+  "assignees",
+];
+
+const wantsJson = process.argv.includes("--json");
+
+const warnings: string[] = [];
+const errors: string[] = [];
+
+// 1. Collect spec slugs (exclude examples/)
+const specsRoot = path.join(repoRoot, "specs");
+const specSlugs: string[] = [];
+if (fs.existsSync(specsRoot)) {
+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {
+    if (entry.isDirectory()) specSlugs.push(entry.name);
+  }
+}
+
+// 2. Collect issue files and validate frontmatter
+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath
+const issuesRoot = path.join(repoRoot, "issues");
+
+if (fs.existsSync(issuesRoot)) {
+  const issueFiles = walkFiles("issues", (f) => {
+    const base = path.basename(f);
+    return base.endsWith(".md") && base !== "README.md";
+  });
+
+  for (const filePath of issueFiles) {
+    const rel = relativeToRoot(filePath);
+    const text = readText(filePath);
+    const fm = extractFrontmatter(text);
+
+    if (!fm) {
+      errors.push(`${rel}: missing YAML frontmatter`);
+      continue;
+    }
+
+    const data = parseSimpleYaml(fm.raw);
+
+    // Required key checks (must exist and have a non-null, non-empty value)
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      if (isMissingRequiredValue(data[key])) {
+        errors.push(`${rel}: missing required frontmatter key "${key}"`);
+      }
+    }
+
+    // Type validation for required scalar keys
+    for (const key of REQUIRED_FRONTMATTER_KEYS) {
+      const value = data[key];
+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {
+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);
+      }
+    }
+
+    // Nullable key checks (must be present in the file, but null is allowed)
+    for (const key of NULLABLE_FRONTMATTER_KEYS) {
+      if (!(key in data)) {
+        errors.push(`${rel}: missing frontmatter key "${key}" (may be null)`);
+      }
+    }
+
+    // Type validation for nullable keys
+    const issueNum = data["issue_number"];
+    if (issueNum !== null && issueNum !== undefined && typeof issueNum !== "number") {
+      errors.push(`${rel}: issue_number must be an integer or null, got ${JSON.stringify(issueNum)}`);
+    }
+    const labels = data["labels"];
+    if (labels !== null && labels !== undefined && !Array.isArray(labels)) {
+      errors.push(`${rel}: labels must be an array or null, got ${JSON.stringify(labels)}`);
+    }
+    const assignees = data["assignees"];
+    if (assignees !== null && assignees !== undefined && !Array.isArray(assignees)) {
+      errors.push(`${rel}: assignees must be an array or null, got ${JSON.stringify(assignees)}`);
+    }
+    const milestone = data["milestone"];
+    if (milestone !== null && milestone !== undefined && typeof milestone !== "string") {
+      errors.push(`${rel}: milestone must be a string or null, got ${JSON.stringify(milestone)}`);
+    }
+    const githubUrl = data["github_url"];
+    if (githubUrl !== null && githubUrl !== undefined && typeof githubUrl !== "string") {
+      errors.push(`${rel}: github_url must be a string or null, got ${JSON.stringify(githubUrl)}`);
+    }
+
+    // Enum validation
+    const rs = data["roadmap_status"];
+    if (rs !== undefined && rs !== null && !VALID_ROADMAP_STATUSES.has(rs as string)) {
+      errors.push(
+        `${rel}: invalid roadmap_status "${rs}" — must be one of: ${[...VALID_ROADMAP_STATUSES].join(", ")}`,
+      );
+    }
+
+    const t = data["type"];
+    if (t !== undefined && t !== null && !VALID_TYPES.has(t as string)) {
+      errors.push(
+        `${rel}: invalid type "${t}" — must be one of: ${[...VALID_TYPES].join(", ")}`,
+      );
+    }
+
+    const st = data["stage"];
+    if (st !== undefined && st !== null && !VALID_STAGES.has(st as string)) {
+      errors.push(
+        `${rel}: invalid stage "${st}" — must be one of: ${[...VALID_STAGES].join(", ")}`,
+      );
+    }
+
+    const slug = data["feature_slug"];
+    if (slug && typeof slug === "string") {
+      // Cross-validate: slug in frontmatter must match the slug in the filename (<number>-<slug>.md).
+      const basename = path.basename(filePath, ".md");
+      const dashIndex = basename.indexOf("-");
+      const fileSlug = dashIndex >= 0 ? basename.slice(dashIndex + 1) : basename;
+      if (slug !== fileSlug) {
```

Fixed in `00cf594`. `check:issues` now extracts the numeric prefix from `<number>-<slug>.md` and hard-fails when it does not match the `issue_number` frontmatter field. Added regression test. Verified with `npm run verify`.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
    "id": 3620048419,
    "node_id": "PR_kwDOSNUxQM7XxY4j",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
    "number": 259,
    "state": "closed",
    "locked": false,
    "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
    "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-03T12:26:15Z",
    "updated_at": "2026-05-03T17:50:19Z",
    "closed_at": "2026-05-03T17:50:18Z",
    "merged_at": "2026-05-03T17:50:18Z",
    "merge_commit_sha": "92991c2015af51aaf02d2bba5095a1ea446eabdf",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/00cf5946b64f4a30882c7b6001e7f2a02853de8b",
    "head": {
      "label": "Luis85:feat/issues-folder-sync",
      "ref": "feat/issues-folder-sync",
      "sha": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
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
      "sha": "ef85097ce33b5aa424c4a02d5a80b8b222f3c6d7",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/259"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/00cf5946b64f4a30882c7b6001e7f2a02853de8b"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 16,
    "changed_files": 38,
    "additions": 1556,
    "deletions": 61
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366198642",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366198642",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366198642,
      "node_id": "IC_kwDOSNUxQM8AAAABBD7ncg",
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
      "created_at": "2026-05-03T12:44:50Z",
      "updated_at": "2026-05-03T12:44:50Z",
      "body": "## Second push — stage-gate handoff + sync-issues bug fixes\n\n**Commit:** b5a1fa0\n\n### What changed\n\n**All 11 stage commands** (`.claude/commands/spec/*.md`) now include:\n- **Pre-stage gate** (before spawning specialist): if no open PR exists and `gh` is available, ask the user whether to create a draft PR first.\n- **Post-stage gate** (after updating workflow-state.md): update `issues/<number>-<slug>.md` (`stage`, `roadmap_status`, `updated_at`), push the branch, mark PR ready for review.\n- `implement.md` has a note that pre-gate runs on the *first* task only; post-gate runs when *all* tasks are done.\n\n**`scripts/sync-issues.ts`** — 3 bugs fixed:\n1. **Milestone false-positive**: `null !== \"null\"` caused spurious writes every sync. Now normalizes both sides to `null | string`.\n2. **Cancelled guard**: sync now preserves `cancelled` status; can no longer auto-overwrite a locally-cancelled issue.\n3. **YAML quoting**: values containing `:`, `#`, spaces, brackets, or `\"` are now quoted; embedded `\"` are escaped.\n\n**`docs/specorator.md`** — new `§3.0 Stage-gate handoff` section added that all 11 commands reference.\n\nAll 270 tests pass; `npm run verify` green.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366198642/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366222793",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366222793",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366222793,
      "node_id": "IC_kwDOSNUxQM8AAAABBD9FyQ",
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
      "created_at": "2026-05-03T12:58:13Z",
      "updated_at": "2026-05-03T12:58:13Z",
      "body": "## Third push — Codex P1/P2 fixes\n\n**Commit:** 2c3b20d\n\n### Findings addressed\n\n**P1 — Pagination (sync-issues.ts):** Replaced `gh issue list --limit 200` with per-issue `gh issue view <n>` fetches. Script now collects all local issue numbers in a first pass, then fetches exactly those issues — no cap regardless of repo size. Missing or deleted GitHub issues resolve to `null` gracefully.\n\n**P2 — check-issues missing nullable keys:** Added `NULLABLE_FRONTMATTER_KEYS` = `[issue_number, github_url, labels, milestone, assignees]`. These keys must exist in the frontmatter but are allowed to be `null` (valid pre-push state). Files missing the key entirely now fail validation.\n\n**P1 — retro.md stage value:** Changed `stage: retro` → `stage: learning` to match `VALID_STAGES` in `check-issues.ts`. Previous value would have caused `check:issues` to hard-fail after every Stage 11 completion.\n\n**Stale P2 — Milestone null comparison:** Already fixed in the previous push (b5a1fa0). Current code normalizes both sides to `null | string` before comparing.\n\n`npm run verify` green (270 tests pass).",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366222793/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366233624",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366233624",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366233624,
      "node_id": "IC_kwDOSNUxQM8AAAABBD9wGA",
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
      "created_at": "2026-05-03T13:03:53Z",
      "updated_at": "2026-05-03T13:03:53Z",
      "body": "## Fourth push — auth check fix\n\n**Commit:** add1401\n\n**P1 — Unauthenticated gh session (new finding):** `ghAvailable()` now calls both `gh --version` and `gh auth status`. Unauthenticated sessions fail fast with a specific message: `` `gh` is not authenticated — run `gh auth login` ``. Previously, auth failures silently fell through to per-issue fetches, which all threw and were treated as \"not found\", leaving local metadata stale with a zero exit code.\n\nAll previous findings remain addressed (see prior comments). `npm run verify` green.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366233624/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366256954",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366256954",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366256954,
      "node_id": "IC_kwDOSNUxQM8AAAABBD_LOg",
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
      "created_at": "2026-05-03T13:16:08Z",
      "updated_at": "2026-05-03T13:16:08Z",
      "body": "## Fifth push — round 3 fixes\n\n**Commit:** 5506cfc\n\n**P1 — fetchGitHubIssue swallows all errors:** `fetchGitHubIssue` now parses stderr to distinguish genuine 404s (`could not resolve / no issues match / not found`) from API, network, permission, and rate-limit failures. Only true 404s return `null`; everything else re-throws and aborts the run with a clear message via the new try/catch at the call site.\n\n**P2 — `spec` not canonical:** `VALID_STAGES` in `check-issues.ts` corrected from `\"spec\"` to `\"specification\"` to match the authoritative enum in `scripts/lib/workflow-schema.ts`. Issue files with `stage: specification` (mirroring `workflow-state.md`) will now pass validation.\n\n**P1 (stale) — ghAvailable unauthenticated:** already fixed in add1401 (fourth push).\n\n`npm run verify` green.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366256954/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366279613",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366279613",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366279613,
      "node_id": "IC_kwDOSNUxQM8AAAABBEAjvQ",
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
      "created_at": "2026-05-03T13:28:21Z",
      "updated_at": "2026-05-03T13:28:21Z",
      "body": "## Sixth push — round 4 fixes\n\n**Commit:** f7f4cf1\n\n**P2 — Nullable key type validation (`check-issues.ts`):** Added explicit type checks for all 5 nullable fields:\n- `issue_number`: must be `number | null` — string `\"123\"` now fails\n- `labels`, `assignees`: must be `array | null` — bare string `bug` now fails\n- `milestone`, `github_url`: must be `string | null`\n\nFiles with wrong types now hard-fail `check:issues`, matching the documented \"hard-fail on malformed frontmatter\" guarantee and making them visible before `sync:issues` silently skips them.\n\n**P2 — `spec` in README stage table (`issues/README.md`):** Roadmap status table corrected: `spec` → `specification` to match `VALID_STAGES` (fixed in prior push).\n\n**Stale findings:** P1 API failure distinction (5506cfc) and P2 specification stage (5506cfc) both already addressed.\n\n`npm run verify` green.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366279613/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366303764",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366303764",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366303764,
      "node_id": "IC_kwDOSNUxQM8AAAABBECCFA",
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
      "created_at": "2026-05-03T13:40:40Z",
      "updated_at": "2026-05-03T13:40:40Z",
      "body": "@codex review\n\nPushed follow-up `0f21532bbbe1718d6db3b309eb08300d2b349698` and resolved the addressed review threads. Local verification: `npm run verify` green.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366303764/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366322308",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366322308",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366322308,
      "node_id": "IC_kwDOSNUxQM8AAAABBEDKhA",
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
      "created_at": "2026-05-03T13:50:51Z",
      "updated_at": "2026-05-03T13:50:51Z",
      "body": "@codex review\n\nPushed `e57a3e7` to address the required frontmatter scalar-type finding and resolve merge conflicts by merging `origin/main`. Local verification: `npm run verify` green.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366322308/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366349665",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366349665",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366349665,
      "node_id": "IC_kwDOSNUxQM8AAAABBEE1YQ",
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
      "created_at": "2026-05-03T14:05:24Z",
      "updated_at": "2026-05-03T14:05:24Z",
      "body": "@codex review\n\nPushed `f026a90` to address the latest review: `stage: spec` is accepted as documented, and issue array frontmatter serialization now escapes quoted characters. Local verification: `npm run verify` green.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366349665/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366375007",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366375007",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366375007,
      "node_id": "IC_kwDOSNUxQM8AAAABBEGYXw",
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
      "created_at": "2026-05-03T14:18:20Z",
      "updated_at": "2026-05-03T14:18:20Z",
      "body": "@codex review\n\nPushed `63d42caf69846edb74ee9bbcad605f13c4eb69a4` to address the latest review: transport-style `could not resolve` errors now fail `sync:issues` instead of being treated as missing GitHub issues, and `check:issues` accepts quoted bracketed scalar strings in required fields. Local verification: `npm run verify` green.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366375007/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366390895",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366390895",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366390895,
      "node_id": "IC_kwDOSNUxQM8AAAABBEHWbw",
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
      "created_at": "2026-05-03T14:26:35Z",
      "updated_at": "2026-05-03T14:26:35Z",
      "body": "@codex review\n\nPushed `abd5c8b4e34c4bee183cbfbd73bdc075bf773eb3` to address the latest review: missing-issue detection is now limited to concrete issue-not-found responses, and quoted flow arrays now parse labels with embedded commas correctly. Local verification: `npm run verify` green.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366390895/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366400061",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366400061",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366400061,
      "node_id": "IC_kwDOSNUxQM8AAAABBEH6PQ",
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
      "created_at": "2026-05-03T14:31:18Z",
      "updated_at": "2026-05-03T14:31:18Z",
      "body": "Codex Review: Didn't find any major issues. Delightful!\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366400061/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366777798",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366777798",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366777798,
      "node_id": "IC_kwDOSNUxQM8AAAABBEe9xg",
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
      "created_at": "2026-05-03T17:45:19Z",
      "updated_at": "2026-05-03T17:45:19Z",
      "body": "@codex review\n\nPushed `00cf594` to address the final 4 Codex P2s from the last two review rounds:\n\n1. **P2 — Decode escaped labels before drift comparison** (`scripts/lib/repo.ts`): `parseYamlScalar` now unescapes `\\\"` → `\"` and `\\\\` → `\\` in double-quoted strings; labels with embedded quotes no longer cause false drift on every sync.\n\n2. **P2 — `issue_number: 0` rejection** (`scripts/check-issues.ts`): `check:issues` now hard-fails when `issue_number` is a non-positive integer.\n\n3. **P2 — ISO date enforcement** (`scripts/check-issues.ts`): `created_at` and `updated_at` are now validated against `/^\\d{4}-\\d{2}-\\d{2}$/`; non-ISO values hard-fail.\n\n4. **P2 — Filename numeric prefix vs. `issue_number`** (`scripts/check-issues.ts`): `check:issues` now cross-validates the `<number>` part of `issues/<number>-<slug>.md` against the `issue_number` frontmatter field.\n\nLocal verification: `npm run verify` green (281 tests pass).",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366777798/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366784568",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#issuecomment-4366784568",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
      "id": 4366784568,
      "node_id": "IC_kwDOSNUxQM8AAAABBEfYOA",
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
      "created_at": "2026-05-03T17:48:15Z",
      "updated_at": "2026-05-03T17:48:15Z",
      "body": "Codex Review: Didn't find any major issues. Already looking forward to the next diff.\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4366784568/reactions",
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
      "id": 25110504600,
      "node_id": "HRDE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LPkmA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110504600",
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
      "created_at": "2026-05-03T17:50:19Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110504383,
      "node_id": "CE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LPjvw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110504383",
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
      "created_at": "2026-05-03T17:50:18Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110504372,
      "node_id": "ME_lADOSNUxQM8AAAABBJQ-As8AAAAF2LPjtA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110504372",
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
      "commit_id": "92991c2015af51aaf02d2bba5095a1ea446eabdf",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/92991c2015af51aaf02d2bba5095a1ea446eabdf",
      "created_at": "2026-05-03T17:50:18Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110484387,
      "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LOVow",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110484387",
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
      "created_at": "2026-05-03T17:48:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110484380,
      "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LOVnA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110484380",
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
      "created_at": "2026-05-03T17:48:17Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110453711,
      "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LMdzw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110453711",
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
      "created_at": "2026-05-03T17:45:21Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25110453697,
      "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2LMdwQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25110453697",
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
      "created_at": "2026-05-03T17:45:20Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25109549964,
      "node_id": "REFE_lADOSNUxQM8AAAABBJQ-As8AAAAF2KVTjA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25109549964",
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
      "commit_id": "bf4d6e04a2ad837003a14376c6b7175755ec117f",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/bf4d6e04a2ad837003a14376c6b7175755ec117f",
      "created_at": "2026-05-03T16:22:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25108331778,
      "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JK9Ag",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108331778",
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
      "created_at": "2026-05-03T14:31:19Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25108331766,
      "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JK89g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108331766",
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
      "created_at": "2026-05-03T14:31:19Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25108280755,
      "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JH1sw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108280755",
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
      "created_at": "2026-05-03T14:26:37Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25108280742,
      "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JH1pg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108280742",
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
      "created_at": "2026-05-03T14:26:37Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25108188620,
      "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JCNzA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108188620",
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
      "created_at": "2026-05-03T14:18:22Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25108188607,
      "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2JCNvw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108188607",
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
      "created_at": "2026-05-03T14:18:22Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25108041336,
      "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2I5OeA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108041336",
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
      "created_at": "2026-05-03T14:05:26Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25108041303,
      "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2I5OVw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25108041303",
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
      "created_at": "2026-05-03T14:05:25Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107881267,
      "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2IvdMw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107881267",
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
      "created_at": "2026-05-03T13:50:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107881257,
      "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2IvdKQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107881257",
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
      "created_at": "2026-05-03T13:50:53Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107770315,
      "node_id": "SE_lADOSNUxQM8AAAABBJQ-As8AAAAF2Ioryw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107770315",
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
      "created_at": "2026-05-03T13:40:42Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107770303,
      "node_id": "MEE_lADOSNUxQM8AAAABBJQ-As8AAAAF2Iorvw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107770303",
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
      "created_at": "2026-05-03T13:40:41Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107507272,
      "node_id": "REFE_lADOSNUxQM8AAAABBJQ-As8AAAAF2IYoSA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107507272",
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
      "commit_id": "5506cfc56549a9792e735de56ff6d804b9021b22",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5506cfc56549a9792e735de56ff6d804b9021b22",
      "created_at": "2026-05-03T13:15:58Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107371916,
      "node_id": "REFE_lADOSNUxQM8AAAABBJQ-As8AAAAF2IQXjA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107371916",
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
      "commit_id": "add140142c8047ac24089d08cb44bd56d592bc5b",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/add140142c8047ac24089d08cb44bd56d592bc5b",
      "created_at": "2026-05-03T13:03:44Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25107306722,
      "node_id": "REFE_lADOSNUxQM8AAAABBJQ-As8AAAAF2IMY4g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25107306722",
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
      "commit_id": "2c3b20d440b0b04bd13a3bdc13ca6942477a6912",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/2c3b20d440b0b04bd13a3bdc13ca6942477a6912",
      "created_at": "2026-05-03T12:58:02Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
        "id": 4371791362,
        "node_id": "PR_kwDOSNUxQM7XxY4j",
        "number": 259,
        "title": "feat(workflow): add issues/ folder with GitHub sync and drift check",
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
        "comments": 13,
        "created_at": "2026-05-03T12:26:15Z",
        "updated_at": "2026-05-03T17:50:19Z",
        "closed_at": "2026-05-03T17:50:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/259",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/259.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/259.patch",
          "merged_at": "2026-05-03T17:50:18Z"
        },
        "body": "## Summary\n\n- Adds `issues/` as the 11th canonical intake folder — one `<number>-<slug>.md` per feature, created automatically by `/spec:start`\n- If `gh` CLI is available at start time, the command creates the GitHub Issue and backfills the number + URL; otherwise leaves `issues/0-<slug>.md` as a placeholder\n- `npm run sync:issues` pulls current label / milestone / assignee / state from GitHub and updates local files (pull-only, per ADR-0030 §4)\n- `npm run check:issues` warns for specs without a linked issue file; hard-fails on malformed frontmatter (NOT in `verify` — offline-safe, per ADR-0030 §6)\n- ADR-0030 records the decision: folder location (D1), creation timing (D2), check severity (D3), sync direction (D4), ADR requirement (D5)\n\n## Changed surfaces\n\n| Surface | Change |\n|---|---|\n| `issues/README.md` | new — folder entry point |\n| `templates/issue-template.md` | new — blank issue with full frontmatter schema |\n| `scripts/check-issues.ts` | new — drift/frontmatter check |\n| `scripts/sync-issues.ts` | new — GitHub pull sync |\n| `.claude/commands/spec/start.md` | step 5 creates issue file |\n| `docs/adr/0030-*.md` | new ADR |\n| `docs/sink.md` | layout + ownership + Issues sub-tree section |\n| `docs/release-package-contents.md` | `issues/` added as 11th intake folder |\n| `scripts/lib/release-package-contract.ts` | `issues` added to `INTAKE_FOLDERS` |\n| `tests/scripts/release-package-contract.test.ts` | assertion updated for 11 folders |\n| `tools/automation-registry.yml` | two new entries |\n| `package.json` | two new scripts |\n\n## Test plan\n\n- [x] `npm run verify` passes green (17 files changed, 17 checks pass)\n- [x] `npm run check:issues` can be run standalone\n- [x] ADR-0030 accepted, ADR index regenerated\n- [x] `INTAKE_FOLDERS` test updated to include `issues`\n- [ ] Manual: run `/spec:start` on a new feature slug and verify `issues/0-<slug>.md` is created\n- [ ] Manual: run `npm run sync:issues` with `gh` authenticated and verify frontmatter updates\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/259/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4216302143,
      "node_id": "PRR_kwDOSNUxQM77T6o_",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `59ffdf91c1`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216302143",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216302143"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T12:28:35Z",
      "commit_id": "59ffdf91c10095a7cb31f04d8514e4e148e01639"
    },
    {
      "id": 4216320729,
      "node_id": "PRR_kwDOSNUxQM77T_LZ",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `b5a1fa07a1`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216320729",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216320729"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T12:47:04Z",
      "commit_id": "b5a1fa07a108eb6163456fb0dd52bd143b9d60a1"
    },
    {
      "id": 4216333843,
      "node_id": "PRR_kwDOSNUxQM77UCYT",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `2c3b20d440`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216333843",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216333843"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T13:01:23Z",
      "commit_id": "2c3b20d440b0b04bd13a3bdc13ca6942477a6912"
    },
    {
      "id": 4216340004,
      "node_id": "PRR_kwDOSNUxQM77UD4k",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `add140142c`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216340004",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216340004"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T13:08:29Z",
      "commit_id": "add140142c8047ac24089d08cb44bd56d592bc5b"
    },
    {
      "id": 4216350466,
      "node_id": "PRR_kwDOSNUxQM77UGcC",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `5506cfc565`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216350466",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216350466"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T13:20:11Z",
      "commit_id": "5506cfc56549a9792e735de56ff6d804b9021b22"
    },
    {
      "id": 4216362495,
      "node_id": "PRR_kwDOSNUxQM77UJX_",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `f7f4cf16f6`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216362495",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216362495"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T13:33:15Z",
      "commit_id": "f7f4cf16f6e087e2c409f10c8ff5812bc0e02272"
    },
    {
      "id": 4216368889,
      "node_id": "PRR_kwDOSNUxQM77UK75",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216368889",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216368889"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T13:40:12Z",
      "commit_id": "0f21532bbbe1718d6db3b309eb08300d2b349698"
    },
    {
      "id": 4216368914,
      "node_id": "PRR_kwDOSNUxQM77UK8S",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216368914",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216368914"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T13:40:13Z",
      "commit_id": "0f21532bbbe1718d6db3b309eb08300d2b349698"
    },
    {
      "id": 4216374565,
      "node_id": "PRR_kwDOSNUxQM77UMUl",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `0f21532bbb`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216374565",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216374565"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T13:46:19Z",
      "commit_id": "0f21532bbbe1718d6db3b309eb08300d2b349698"
    },
    {
      "id": 4216378711,
      "node_id": "PRR_kwDOSNUxQM77UNVX",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216378711",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216378711"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T13:50:49Z",
      "commit_id": "e57a3e77b95d64f124ff649240f857ab3c08af86"
    },
    {
      "id": 4216382178,
      "node_id": "PRR_kwDOSNUxQM77UOLi",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `e57a3e77b9`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216382178",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216382178"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T13:54:22Z",
      "commit_id": "e57a3e77b95d64f124ff649240f857ab3c08af86"
    },
    {
      "id": 4216392879,
      "node_id": "PRR_kwDOSNUxQM77UQyv",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216392879",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216392879"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T14:05:20Z",
      "commit_id": "f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a"
    },
    {
      "id": 4216392909,
      "node_id": "PRR_kwDOSNUxQM77UQzN",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216392909",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216392909"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T14:05:21Z",
      "commit_id": "f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a"
    },
    {
      "id": 4216396394,
      "node_id": "PRR_kwDOSNUxQM77URpq",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `f026a90d0a`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216396394",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216396394"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T14:08:53Z",
      "commit_id": "f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a"
    },
    {
      "id": 4216405003,
      "node_id": "PRR_kwDOSNUxQM77UTwL",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216405003",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216405003"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T14:18:01Z",
      "commit_id": "63d42caf69846edb74ee9bbcad605f13c4eb69a4"
    },
    {
      "id": 4216405094,
      "node_id": "PRR_kwDOSNUxQM77UTxm",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216405094",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216405094"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T14:18:06Z",
      "commit_id": "63d42caf69846edb74ee9bbcad605f13c4eb69a4"
    },
    {
      "id": 4216409580,
      "node_id": "PRR_kwDOSNUxQM77UU3s",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `63d42caf69`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216409580",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216409580"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T14:22:43Z",
      "commit_id": "63d42caf69846edb74ee9bbcad605f13c4eb69a4"
    },
    {
      "id": 4216413126,
      "node_id": "PRR_kwDOSNUxQM77UVvG",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216413126",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216413126"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T14:26:20Z",
      "commit_id": "abd5c8b4e34c4bee183cbfbd73bdc075bf773eb3"
    },
    {
      "id": 4216413212,
      "node_id": "PRR_kwDOSNUxQM77UVwc",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216413212",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216413212"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T14:26:25Z",
      "commit_id": "abd5c8b4e34c4bee183cbfbd73bdc075bf773eb3"
    },
    {
      "id": 4216541867,
      "node_id": "PRR_kwDOSNUxQM77U1Kr",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `bf4d6e04a2`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216541867",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216541867"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T16:29:46Z",
      "commit_id": "bf4d6e04a2ad837003a14376c6b7175755ec117f"
    },
    {
      "id": 4216560245,
      "node_id": "PRR_kwDOSNUxQM77U5p1",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `3af6b80919`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216560245",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216560245"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T16:50:37Z",
      "commit_id": "3af6b809197a15ecc9f89651510a124aad9f6737"
    },
    {
      "id": 4216595551,
      "node_id": "PRR_kwDOSNUxQM77VCRf",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `dc803f68e7`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216595551",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216595551"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T17:05:48Z",
      "commit_id": "dc803f68e785b7c1fb11007648c04c0ec9393c01"
    },
    {
      "id": 4216626839,
      "node_id": "PRR_kwDOSNUxQM77VJ6X",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `85a0039024`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216626839",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216626839"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T17:37:40Z",
      "commit_id": "85a0039024c8fa2261729209f2aa547eec235955"
    },
    {
      "id": 4216634499,
      "node_id": "PRR_kwDOSNUxQM77VLyD",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634499",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634499"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T17:44:56Z",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b"
    },
    {
      "id": 4216634540,
      "node_id": "PRR_kwDOSNUxQM77VLys",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634540",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634540"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T17:44:59Z",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b"
    },
    {
      "id": 4216634654,
      "node_id": "PRR_kwDOSNUxQM77VL0e",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634654",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634654"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T17:45:06Z",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b"
    },
    {
      "id": 4216634665,
      "node_id": "PRR_kwDOSNUxQM77VL0p",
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
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634665",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#pullrequestreview-4216634665"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "submitted_at": "2026-05-03T17:45:07Z",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178109221",
      "pull_request_review_id": 4216302143,
      "id": 3178109221,
      "node_id": "PRRC_kwDOSNUxQM69bhkl",
      "diff_hunk": "@@ -0,0 +1,218 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): boolean {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+    return true;\n+  } catch {\n+    return false;\n+  }\n+}\n+\n+function fetchGitHubIssues(): Map<number, GitHubIssue> {\n+  const raw = execSync(\n+    \"gh issue list --json number,title,state,labels,milestone,assignees,url --limit 200 --state all\",\n+    { encoding: \"utf8\" },",
      "path": "scripts/sync-issues.ts",
      "commit_id": "b5a1fa07a108eb6163456fb0dd52bd143b9d60a1",
      "original_commit_id": "59ffdf91c10095a7cb31f04d8514e4e148e01639",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Fetch all issue pages before syncing local mirrors**\n\n`sync:issues` claims to reconcile every `issues/<n>-<slug>.md`, but `gh issue list` is hard-capped to 200 items here, so repositories with more than 200 issues will silently miss older issue numbers and mark those files as “not found,” leaving local roadmap metadata stale. The GitHub CLI `--limit` flag is a maximum fetch count, not an “all pages” mode, so this needs pagination or per-issue lookup to avoid drift.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T12:28:35Z",
      "updated_at": "2026-05-03T12:28:35Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178109221",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178109221"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178109221"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178109221/reactions",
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
      "original_start_line": 61,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 62,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 62,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178109222",
      "pull_request_review_id": 4216302143,
      "id": 3178109222,
      "node_id": "PRRC_kwDOSNUxQM69bhkm",
      "diff_hunk": "@@ -0,0 +1,218 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): boolean {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+    return true;\n+  } catch {\n+    return false;\n+  }\n+}\n+\n+function fetchGitHubIssues(): Map<number, GitHubIssue> {\n+  const raw = execSync(\n+    \"gh issue list --json number,title,state,labels,milestone,assignees,url --limit 200 --state all\",\n+    { encoding: \"utf8\" },\n+  );\n+  const issues: GitHubIssue[] = JSON.parse(raw);\n+  return new Map(issues.map((i) => [i.number, i]));\n+}\n+\n+function deriveRoadmapStatus(ghState: string, labels: string[]): string {\n+  if (labels.includes(\"shipped\") || labels.includes(\"released\")) return \"shipped\";\n+  if (labels.includes(\"in-review\") || labels.includes(\"review\")) return \"in-review\";\n+  if (labels.includes(\"in-progress\") || labels.includes(\"wip\")) return \"in-progress\";\n+  if (ghState === \"CLOSED\") return \"shipped\";\n+  return \"planned\";\n+}\n+\n+function today(): string {\n+  return new Date().toISOString().slice(0, 10);\n+}\n+\n+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {\n+  let result = raw;\n+  for (const [key, value] of Object.entries(patches)) {\n+    const serialized =\n+      value === null\n+        ? \"null\"\n+        : Array.isArray(value)\n+          ? value.length === 0\n+            ? \"[]\"\n+            : `[${(value as string[]).map((v) => `\"${v}\"`).join(\", \")}]`\n+          : typeof value === \"string\"\n+            ? value.includes(\" \")\n+              ? `\"${value}\"`\n+              : value\n+            : String(value);\n+\n+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\\\s*).*$`, \"m\");\n+    if (linePattern.test(result)) {\n+      result = result.replace(linePattern, `$1${serialized}`);\n+    }\n+  }\n+  return result;\n+}\n+\n+function escapeRe(s: string): string {\n+  return s.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\n+}\n+\n+function rebuildDocument(fm: string, body: string): string {\n+  return `---\\n${fm}\\n---\\n${body}`;\n+}\n+\n+const results: { file: string; changes: string[]; skipped?: string }[] = [];\n+\n+if (!ghAvailable()) {\n+  console.error(\"sync:issues: `gh` CLI not found or not authenticated. Aborting.\");\n+  process.exit(1);\n+}\n+\n+let ghIssues: Map<number, GitHubIssue>;\n+try {\n+  ghIssues = fetchGitHubIssues();\n+} catch (err) {\n+  console.error(`sync:issues: failed to fetch GitHub issues — ${err instanceof Error ? err.message : err}`);\n+  process.exit(1);\n+}\n+\n+const issueFiles = walkFiles(\"issues\", (f) => {\n+  const base = path.basename(f);\n+  return base.endsWith(\".md\") && base !== \"README.md\";\n+});\n+\n+for (const filePath of issueFiles) {\n+  const rel = relativeToRoot(filePath);\n+  const text = readText(filePath);\n+  const parsed = extractFrontmatter(text);\n+\n+  if (!parsed) {\n+    results.push({ file: rel, changes: [], skipped: \"no frontmatter\" });\n+    continue;\n+  }\n+\n+  const data = parseSimpleYaml(parsed.raw);\n+  const issueNumber = typeof data[\"issue_number\"] === \"number\" ? data[\"issue_number\"] : null;\n+\n+  if (!issueNumber) {\n+    results.push({ file: rel, changes: [], skipped: \"issue_number is null (not yet pushed to GitHub)\" });\n+    continue;\n+  }\n+\n+  const gh = ghIssues.get(issueNumber);\n+  if (!gh) {\n+    results.push({ file: rel, changes: [], skipped: `GitHub issue #${issueNumber} not found in repository` });\n+    continue;\n+  }\n+\n+  const labelNames = gh.labels.map((l) => l.name);\n+  const newRoadmapStatus = deriveRoadmapStatus(gh.state, labelNames);\n+  const newMilestone = gh.milestone?.title ?? null;\n+  const newAssignees = gh.assignees.map((a) => a.login);\n+\n+  const patches: Record<string, unknown> = {};\n+  const changes: string[] = [];\n+\n+  if (data[\"roadmap_status\"] !== newRoadmapStatus) {\n+    patches[\"roadmap_status\"] = newRoadmapStatus;\n+    changes.push(`roadmap_status: ${data[\"roadmap_status\"]} → ${newRoadmapStatus}`);\n+  }\n+\n+  const currentLabels = Array.isArray(data[\"labels\"]) ? (data[\"labels\"] as string[]) : [];\n+  if (JSON.stringify(currentLabels.sort()) !== JSON.stringify(labelNames.sort())) {\n+    patches[\"labels\"] = labelNames;\n+    changes.push(`labels updated`);\n+  }\n+\n+  if (data[\"milestone\"] !== (newMilestone ?? \"null\")) {\n+    patches[\"milestone\"] = newMilestone;",
      "path": "scripts/sync-issues.ts",
      "commit_id": "59ffdf91c10095a7cb31f04d8514e4e148e01639",
      "original_commit_id": "59ffdf91c10095a7cb31f04d8514e4e148e01639",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Compare milestone against null, not the string \"null\"**\n\nThis comparison treats a real YAML `null` milestone as different from GitHub `null` because it compares to the string `\"null\"`, so files with `milestone: null` are reported as changed on every sync and get unnecessary rewrites (including `updated_at` churn). That creates persistent false-positive updates even when nothing changed remotely.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T12:28:35Z",
      "updated_at": "2026-05-03T12:28:35Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178109222",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178109222"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178109222"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178109222/reactions",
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
      "original_start_line": 175,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 176,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 176,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178109224",
      "pull_request_review_id": 4216302143,
      "id": 3178109224,
      "node_id": "PRRC_kwDOSNUxQM69bhko",
      "diff_hunk": "@@ -0,0 +1,156 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"spec\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];",
      "path": "scripts/check-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "59ffdf91c10095a7cb31f04d8514e4e148e01639",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Validate all required issue frontmatter keys**\n\n`check:issues` is documented as hard-failing malformed/missing required issue frontmatter, but this required-key list omits schema fields like `issue_number`, `github_url`, `labels`, `milestone`, and `assignees`, so files missing those keys still pass validation. In that state, downstream sync behavior becomes inconsistent (for example, missing `issue_number` causes silent skips) while the checker reports no schema error.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T12:28:35Z",
      "updated_at": "2026-05-03T12:28:35Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178109224",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178109224"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178109224"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178109224/reactions",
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
      "start_line": 49,
      "original_start_line": 48,
      "start_side": "RIGHT",
      "line": 57,
      "original_line": 56,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 56,
      "position": 57,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178130474",
      "pull_request_review_id": 4216320729,
      "id": 3178130474,
      "node_id": "PRRC_kwDOSNUxQM69bmwq",
      "diff_hunk": "@@ -19,6 +20,7 @@ Run **stage 11 — Learning**. Mandatory after every feature, including clean sh\n    - actions (each with owner + due),\n    - amendments (proposed changes to templates / agents / constitution; each non-trivial change opens an ADR),\n    - lessons.\n-3. Update `workflow-state.md`: mark `retrospective.md: complete`, set `status: done`.\n-4. If amendments touch the kit, the retrospective **drafts** the proposed change inside `retrospective.md` (Actions table); the human (not the agent) sequences any PR against `templates/`, `.claude/agents/`, `docs/quality-framework.md`, or `memory/constitution.md`.\n-5. Print closing summary: feature complete; suggest `/spec:start <slug>` for the next feature, plus a list of open action items from the retro.\n+4. Update `workflow-state.md`: mark `retrospective.md: complete`, set `status: done`.\n+5. If amendments touch the kit, the retrospective **drafts** the proposed change inside `retrospective.md` (Actions table); the human (not the agent) sequences any PR against `templates/`, `.claude/agents/`, `docs/quality-framework.md`, or `memory/constitution.md`.\n+6. **Post-stage gate** — see `docs/specorator.md §3.0`: update `issues/<number>-<slug>.md` (`stage: retro`, `roadmap_status: shipped`, `updated_at`), push the branch, and mark the PR ready for review.",
      "path": ".claude/commands/spec/retro.md",
      "commit_id": "b5a1fa07a108eb6163456fb0dd52bd143b9d60a1",
      "original_commit_id": "b5a1fa07a108eb6163456fb0dd52bd143b9d60a1",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Use `learning` stage value in retro issue update**\n\nThe post-stage gate here instructs agents to write `stage: retro`, but the issue schema and validator only accept `learning` (see `VALID_STAGES` in `scripts/check-issues.ts`). If users follow this command, `issues/<number>-<slug>.md` becomes invalid and `npm run check:issues` will hard-fail on the next run, creating a workflow-breaking false error at the end of Stage 11.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T12:47:04Z",
      "updated_at": "2026-05-03T12:47:04Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178130474",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178130474"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178130474"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178130474/reactions",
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
      "original_line": 25,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 19,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178146809",
      "pull_request_review_id": 4216333843,
      "id": 3178146809,
      "node_id": "PRRC_kwDOSNUxQM69bqv5",
      "diff_hunk": "@@ -0,0 +1,242 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): boolean {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+    return true;",
      "path": "scripts/sync-issues.ts",
      "commit_id": "2c3b20d440b0b04bd13a3bdc13ca6942477a6912",
      "original_commit_id": "2c3b20d440b0b04bd13a3bdc13ca6942477a6912",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Fail fast when GitHub CLI is unauthenticated**\n\n`sync:issues` claims it aborts when `gh` is missing **or not authenticated**, but `ghAvailable()` only runs `gh --version`, so unauthenticated sessions pass this gate. In that state, each `gh issue view` call is caught and treated as “not found”, and the script exits successfully with skipped files, silently leaving local issue metadata stale. The `gh auth status` manual states auth issues exit with code 1, so this should be checked up front (instead of swallowing all `gh issue view` errors as missing issues).\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:01:23Z",
      "updated_at": "2026-05-03T13:01:23Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178146809",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178146809"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178146809"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178146809/reactions",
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
      "original_line": 53,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 53,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178154633",
      "pull_request_review_id": 4216340004,
      "id": 3178154633,
      "node_id": "PRRC_kwDOSNUxQM69bsqJ",
      "diff_hunk": "@@ -0,0 +1,248 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch {\n+    return null;",
      "path": "scripts/sync-issues.ts",
      "commit_id": "add140142c8047ac24089d08cb44bd56d592bc5b",
      "original_commit_id": "add140142c8047ac24089d08cb44bd56d592bc5b",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Distinguish API failures from missing GitHub issues**\n\n`fetchGitHubIssue` converts every `gh issue view` failure into `null`, and the caller later reports it as \"not found\" and exits successfully. Because `gh` uses non-zero exit codes for any command failure, transient API/network failures or permission errors will be misclassified as missing issues, so `sync:issues` can silently skip updates and leave local metadata stale without failing the run.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:08:29Z",
      "updated_at": "2026-05-03T13:08:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178154633",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178154633"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178154633"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178154633/reactions",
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
      "original_start_line": 71,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 72,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 72,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178154634",
      "pull_request_review_id": 4216340004,
      "id": 3178154634,
      "node_id": "PRRC_kwDOSNUxQM69bsqK",
      "diff_hunk": "@@ -0,0 +1,172 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"spec\",",
      "path": "scripts/check-issues.ts",
      "commit_id": "add140142c8047ac24089d08cb44bd56d592bc5b",
      "original_commit_id": "add140142c8047ac24089d08cb44bd56d592bc5b",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Accept `specification` as a valid issue stage**\n\nThe validator only allows `spec` here, but the canonical workflow stage enum uses `specification` (e.g., workflow-state templates and schema). If an issue file mirrors `workflow-state.md` as documented, setting `stage: specification` will be treated as invalid and `check:issues` will hard-fail even though the stage value is valid in the lifecycle.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:08:29Z",
      "updated_at": "2026-05-03T13:08:29Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178154634",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178154634"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178154634"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178154634/reactions",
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
      "original_line": 38,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 38,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178168806",
      "pull_request_review_id": 4216350466,
      "id": 3178168806,
      "node_id": "PRRC_kwDOSNUxQM69bwHm",
      "diff_hunk": "@@ -0,0 +1,172 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (data[key] === undefined || data[key] === null || data[key] === \"\") {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);\n+      }\n+    }\n+\n+    // Nullable key checks (must be present in the file, but null is allowed)\n+    for (const key of NULLABLE_FRONTMATTER_KEYS) {\n+      if (!(key in data)) {\n+        errors.push(`${rel}: missing frontmatter key \"${key}\" (may be null)`);",
      "path": "scripts/check-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "5506cfc56549a9792e735de56ff6d804b9021b22",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Validate issue frontmatter field types in check:issues**\n\n`check:issues` only enforces that nullable keys exist, so malformed values like `issue_number: \"123\"` or `labels: bug` pass as valid frontmatter. This breaks the script’s documented “hard-fail on malformed frontmatter” guarantee and causes downstream drift because `sync:issues` only syncs files where `issue_number` is a numeric type, silently skipping these malformed files.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:20:11Z",
      "updated_at": "2026-05-03T13:20:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178168806",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178168806"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178168806"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178168806/reactions",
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
      "start_line": 120,
      "original_start_line": 111,
      "start_side": "RIGHT",
      "line": 122,
      "original_line": 113,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 113,
      "position": 122,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178168808",
      "pull_request_review_id": 4216350466,
      "id": 3178168808,
      "node_id": "PRRC_kwDOSNUxQM69bwHo",
      "diff_hunk": "@@ -0,0 +1,79 @@\n+---\n+title: \"Feature Issues\"\n+folder: \"issues\"\n+description: \"Canonical local mirror of feature issue tracking; one file per issue, synced with GitHub Issues.\"\n+entry_point: true\n+---\n+\n+# Feature Issues\n+\n+Local mirror of feature issue tracking. One Markdown file per issue, with structured frontmatter that maps to GitHub Issues and tracks roadmap state across the Specorator lifecycle.\n+\n+## Purpose\n+\n+- Provides a single queryable source of **roadmap status** (`planned → in-progress → in-review → shipped`) for all features.\n+- Mirrors **GitHub Issue metadata** (number, labels, milestone, assignees, URL) locally for offline access and scripting.\n+- Enforces that every feature started with `/spec:start` has a named issue record from day one.\n+\n+## File naming\n+\n+```\n+issues/<number>-<slug>.md\n+```\n+\n+- `<number>` — GitHub Issue number. Use `0` as a placeholder until the GitHub issue is created.\n+- `<slug>` — must match the `feature_slug` in the file's frontmatter and the corresponding `specs/<slug>/` directory name.\n+\n+**Examples:**\n+\n+```\n+issues/42-issues-folder-sync.md\n+issues/0-offline-feature-draft.md    # not yet pushed to GitHub\n+```\n+\n+## Frontmatter schema\n+\n+```yaml\n+---\n+issue_number: 42            # integer, or null before GitHub creation\n+title: \"Human-readable title\"\n+feature_slug: my-feature    # matches specs/my-feature/\n+type: feature               # feature | bug | chore | docs\n+roadmap_status: planned     # planned | in-progress | in-review | shipped | cancelled\n+stage: idea                 # current lifecycle stage (mirrors workflow-state.md current_stage)\n+github_url: null            # filled after gh issue create\n+labels: []\n+milestone: null\n+assignees: []\n+created_at: YYYY-MM-DD\n+updated_at: YYYY-MM-DD\n+---\n+```\n+\n+## Roadmap status\n+\n+| Status | When |\n+|---|---|\n+| `planned` | stages: idea → research → requirements → design → spec → tasks |",
      "path": "issues/README.md",
      "commit_id": "5506cfc56549a9792e735de56ff6d804b9021b22",
      "original_commit_id": "5506cfc56549a9792e735de56ff6d804b9021b22",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use canonical stage token in issue-stage mapping**\n\nThis stage mapping tells users to use `spec`, but the validator in `scripts/check-issues.ts` only accepts `specification`. If users follow this table when updating issue frontmatter, `npm run check:issues` hard-fails with an invalid stage error, blocking the post-stage workflow even though they followed repository docs.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:20:11Z",
      "updated_at": "2026-05-03T13:20:11Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178168808",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178168808"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178168808"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178168808/reactions",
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
      "original_line": 57,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 57,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178184209",
      "pull_request_review_id": 4216362495,
      "id": 3178184209,
      "node_id": "PRRC_kwDOSNUxQM69bz4R",
      "diff_hunk": "@@ -0,0 +1,194 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (data[key] === undefined || data[key] === null || data[key] === \"\") {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);",
      "path": "scripts/check-issues.ts",
      "commit_id": "f7f4cf16f6e087e2c409f10c8ff5812bc0e02272",
      "original_commit_id": "f7f4cf16f6e087e2c409f10c8ff5812bc0e02272",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Reject blank required frontmatter values**\n\n`check:issues` currently treats required keys as present unless they are `undefined`, `null`, or `\"\"`, but the parser used here turns a blank YAML scalar like `title:` into `{}`; that means malformed files with empty `title`, `feature_slug`, `created_at`, or `updated_at` pass without error even though the script promises to hard-fail malformed frontmatter. I verified this by running `npm run check:issues -- --json` against a temporary issue file containing blank required fields, which exited successfully with no errors.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:33:15Z",
      "updated_at": "2026-05-03T13:33:15Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178184209",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178184209"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178184209"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178184209/reactions",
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
      "original_start_line": 105,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 106,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 106,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178184210",
      "pull_request_review_id": 4216362495,
      "id": 3178184210,
      "node_id": "PRRC_kwDOSNUxQM69bz4S",
      "diff_hunk": "@@ -124,6 +124,37 @@ Each stage **consumes inputs**, **produces a defined artifact**, **is owned by o\n \n Quality gates per stage are summarised below; the full Definition of Done lives in [`docs/quality-framework.md`](quality-framework.md).\n \n+### 3.0 Stage-gate handoff (applies to every stage)\n+\n+Every stage command runs two standard phases around the specialist agent's work.\n+\n+#### Pre-stage gate (before spawning the specialist)\n+\n+1. Check whether an open PR already exists for the current branch (`gh pr list --head <branch> --state open`).\n+2. If no PR exists **and** `gh` is available, ask: **\"Create a draft PR now to isolate and document this stage's work? (y/n)\"**\n+   - Yes → `gh pr create --draft --title \"feat(<slug>): [WIP] Stage N — <stage-name>\" --body \"Closes <github_url from issues/*.md>\\n\\nStage N: <stage-name>\"`. Record the PR URL in `workflow-state.md` hand-off notes.\n+   - No → proceed; the user may open the PR manually at any time.\n+3. If a PR already exists, print its URL so the user has context.\n+\n+#### Post-stage gate (after the specialist agent returns and workflow-state.md is updated)\n+\n+1. **Update the issue file** (`issues/<number>-<slug>.md`):\n+   - Set `stage` to the completed stage name.\n+   - Update `roadmap_status` using the mapping below.\n+   - Set `updated_at` to today.\n+2. **Push the branch** (`git push`) so the PR reflects the latest work.\n+3. **Mark PR ready for review** (`gh pr ready <PR>`) so reviewers are notified. If no PR exists (user declined at pre-stage), skip this step.\n+\n+#### `roadmap_status` by stage\n+\n+| Stage | `roadmap_status` |\n+|---|---|\n+| idea, research, requirements, design, spec, tasks | `planned` |",
      "path": "docs/specorator.md",
      "commit_id": "f7f4cf16f6e087e2c409f10c8ff5812bc0e02272",
      "original_commit_id": "f7f4cf16f6e087e2c409f10c8ff5812bc0e02272",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use canonical specification stage token in stage map**\n\nThis stage map documents `spec` as a valid stage, but `check:issues` only accepts `specification`; since every stage command now points users to `docs/specorator.md §3.0` for post-stage issue updates, following this table can produce `stage: spec` and make `npm run check:issues` fail. Fresh evidence in this commit is the new cross-command gate reference to §3.0, which makes this mismatch directly workflow-breaking rather than an isolated doc typo.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:33:15Z",
      "updated_at": "2026-05-03T13:33:15Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178184210",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178184210"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178184210"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178184210/reactions",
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
      "original_line": 152,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 29,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178192517",
      "pull_request_review_id": 4216368889,
      "id": 3178192517,
      "node_id": "PRRC_kwDOSNUxQM69b16F",
      "diff_hunk": "@@ -0,0 +1,194 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (data[key] === undefined || data[key] === null || data[key] === \"\") {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);",
      "path": "scripts/check-issues.ts",
      "commit_id": "f7f4cf16f6e087e2c409f10c8ff5812bc0e02272",
      "original_commit_id": "f7f4cf16f6e087e2c409f10c8ff5812bc0e02272",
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
      "body": "Fixed in `0f21532bbbe1718d6db3b309eb08300d2b349698`. `check:issues` now treats parser-produced empty objects from blank YAML scalars as missing required values, with a regression test covering blank `title`, `feature_slug`, `created_at`, and `updated_at`. Verified with `npm run verify`.",
      "created_at": "2026-05-03T13:40:12Z",
      "updated_at": "2026-05-03T13:40:12Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178192517",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178192517"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178192517"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178192517/reactions",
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
      "original_start_line": 105,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 106,
      "side": "RIGHT",
      "in_reply_to_id": 3178184209,
      "author_association": "OWNER",
      "original_position": 106,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178192543",
      "pull_request_review_id": 4216368914,
      "id": 3178192543,
      "node_id": "PRRC_kwDOSNUxQM69b16f",
      "diff_hunk": "@@ -124,6 +124,37 @@ Each stage **consumes inputs**, **produces a defined artifact**, **is owned by o\n \n Quality gates per stage are summarised below; the full Definition of Done lives in [`docs/quality-framework.md`](quality-framework.md).\n \n+### 3.0 Stage-gate handoff (applies to every stage)\n+\n+Every stage command runs two standard phases around the specialist agent's work.\n+\n+#### Pre-stage gate (before spawning the specialist)\n+\n+1. Check whether an open PR already exists for the current branch (`gh pr list --head <branch> --state open`).\n+2. If no PR exists **and** `gh` is available, ask: **\"Create a draft PR now to isolate and document this stage's work? (y/n)\"**\n+   - Yes → `gh pr create --draft --title \"feat(<slug>): [WIP] Stage N — <stage-name>\" --body \"Closes <github_url from issues/*.md>\\n\\nStage N: <stage-name>\"`. Record the PR URL in `workflow-state.md` hand-off notes.\n+   - No → proceed; the user may open the PR manually at any time.\n+3. If a PR already exists, print its URL so the user has context.\n+\n+#### Post-stage gate (after the specialist agent returns and workflow-state.md is updated)\n+\n+1. **Update the issue file** (`issues/<number>-<slug>.md`):\n+   - Set `stage` to the completed stage name.\n+   - Update `roadmap_status` using the mapping below.\n+   - Set `updated_at` to today.\n+2. **Push the branch** (`git push`) so the PR reflects the latest work.\n+3. **Mark PR ready for review** (`gh pr ready <PR>`) so reviewers are notified. If no PR exists (user declined at pre-stage), skip this step.\n+\n+#### `roadmap_status` by stage\n+\n+| Stage | `roadmap_status` |\n+|---|---|\n+| idea, research, requirements, design, spec, tasks | `planned` |",
      "path": "docs/specorator.md",
      "commit_id": "f7f4cf16f6e087e2c409f10c8ff5812bc0e02272",
      "original_commit_id": "f7f4cf16f6e087e2c409f10c8ff5812bc0e02272",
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
      "body": "Fixed in `0f21532bbbe1718d6db3b309eb08300d2b349698`. `docs/specorator.md` now uses the canonical `specification` stage token in the stage-to-roadmap-status map. Verified with `npm run verify`.",
      "created_at": "2026-05-03T13:40:13Z",
      "updated_at": "2026-05-03T13:40:13Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178192543",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178192543"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178192543"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178192543/reactions",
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
      "original_line": 152,
      "side": "RIGHT",
      "in_reply_to_id": 3178184210,
      "author_association": "OWNER",
      "original_position": 29,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178199924",
      "pull_request_review_id": 4216374565,
      "id": 3178199924,
      "node_id": "PRRC_kwDOSNUxQM69b3t0",
      "diff_hunk": "@@ -0,0 +1,207 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (isMissingRequiredValue(data[key])) {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);\n+      }",
      "path": "scripts/check-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "0f21532bbbe1718d6db3b309eb08300d2b349698",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Validate required issue frontmatter key types**\n\nThe required-key loop only checks for presence/non-blank values, so malformed values like `title: []`, `feature_slug: {x: y}`, or `created_at: []` pass without error even though ADR-0030 says malformed issue frontmatter should hard-fail. This lets structurally invalid issue records pass `check:issues` and can break downstream scripts that assume required fields are strings/date scalars.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:46:19Z",
      "updated_at": "2026-05-03T13:46:19Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178199924",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178199924"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178199924"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178199924/reactions",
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
      "start_line": 105,
      "original_start_line": 104,
      "start_side": "RIGHT",
      "line": 108,
      "original_line": 107,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 107,
      "position": 108,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178205061",
      "pull_request_review_id": 4216378711,
      "id": 3178205061,
      "node_id": "PRRC_kwDOSNUxQM69b4-F",
      "diff_hunk": "@@ -0,0 +1,207 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (isMissingRequiredValue(data[key])) {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);\n+      }",
      "path": "scripts/check-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "0f21532bbbe1718d6db3b309eb08300d2b349698",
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
      "body": "Fixed in `e57a3e7`. `check:issues` now validates required issue frontmatter fields as string scalars and rejects inline collection-shaped values, with a regression test covering `title: []`, `feature_slug: {x: y}`, and `created_at: []`. I also merged `origin/main` and resolved the ADR index conflict by keeping ADR-0028, ADR-0029, and ADR-0030 in order. Verified with `npm run verify`.",
      "created_at": "2026-05-03T13:50:49Z",
      "updated_at": "2026-05-03T13:50:49Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178205061",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178205061"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178205061"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178205061/reactions",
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
      "start_line": 105,
      "original_start_line": 104,
      "start_side": "RIGHT",
      "line": 108,
      "original_line": 107,
      "side": "RIGHT",
      "in_reply_to_id": 3178199924,
      "author_association": "OWNER",
      "original_position": 107,
      "position": 108,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178209571",
      "pull_request_review_id": 4216382178,
      "id": 3178209571,
      "node_id": "PRRC_kwDOSNUxQM69b6Ej",
      "diff_hunk": "@@ -0,0 +1,219 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",",
      "path": "scripts/check-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "e57a3e77b95d64f124ff649240f857ab3c08af86",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Accept documented `stage: spec` value**\n\n`check:issues` currently rejects `stage: spec` because `VALID_STAGES` only allows `specification`. In this same feature, the issue schema documentation uses `spec` as an allowed token, so users following the documented frontmatter can hit a hard failure in `npm run check:issues` even when their file is otherwise valid. Add `spec` (or normalize aliases) so validation matches the published schema.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:54:22Z",
      "updated_at": "2026-05-03T13:54:22Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178209571",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178209571"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178209571"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178209571/reactions",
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
      "start_line": 34,
      "original_start_line": 33,
      "start_side": "RIGHT",
      "line": 40,
      "original_line": 39,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 39,
      "position": 40,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178209574",
      "pull_request_review_id": 4216382178,
      "id": 3178209574,
      "node_id": "PRRC_kwDOSNUxQM69b6Em",
      "diff_hunk": "@@ -0,0 +1,263 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  let stderr = \"\";\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch (err) {\n+    const buf = (err as { stderr?: Buffer | string }).stderr;\n+    stderr = typeof buf === \"string\" ? buf : (buf?.toString() ?? \"\");\n+  }\n+  // gh exits non-zero for both \"issue not found\" and API/network failures.\n+  // Only treat genuine 404s as null; re-throw everything else so the caller\n+  // can abort rather than silently leaving metadata stale.\n+  if (/could not resolve|no issues match|not found/i.test(stderr)) {\n+    return null;\n+  }\n+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || \"unknown error\"}`);\n+}\n+\n+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {\n+  const map = new Map<number, GitHubIssue>();\n+  for (const n of numbers) {\n+    const issue = fetchGitHubIssue(n);\n+    if (issue) map.set(n, issue);\n+  }\n+  return map;\n+}\n+\n+function deriveRoadmapStatus(ghState: string, labels: string[]): string {\n+  if (labels.includes(\"shipped\") || labels.includes(\"released\")) return \"shipped\";\n+  if (labels.includes(\"in-review\") || labels.includes(\"review\")) return \"in-review\";\n+  if (labels.includes(\"in-progress\") || labels.includes(\"wip\")) return \"in-progress\";\n+  if (ghState === \"CLOSED\") return \"shipped\";\n+  return \"planned\";\n+}\n+\n+function today(): string {\n+  return new Date().toISOString().slice(0, 10);\n+}\n+\n+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {\n+  let result = raw;\n+  for (const [key, value] of Object.entries(patches)) {\n+    const serialized =\n+      value === null\n+        ? \"null\"\n+        : Array.isArray(value)\n+          ? value.length === 0\n+            ? \"[]\"\n+            : `[${(value as string[]).map((v) => `\"${v}\"`).join(\", \")}]`",
      "path": "scripts/sync-issues.ts",
      "commit_id": "e57a3e77b95d64f124ff649240f857ab3c08af86",
      "original_commit_id": "e57a3e77b95d64f124ff649240f857ab3c08af86",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Escape quoted characters in array YAML serialization**\n\n`sync:issues` writes array values by wrapping each item in double quotes without escaping embedded quotes. If a GitHub label contains `\"`, the generated frontmatter becomes invalid YAML, which can then break downstream checks/parsing. Escape per-item content before joining so `labels`/`assignees` updates are always syntactically safe.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T13:54:22Z",
      "updated_at": "2026-05-03T13:54:22Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178209574",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178209574"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178209574"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178209574/reactions",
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
      "original_line": 115,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 115,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178223446",
      "pull_request_review_id": 4216392879,
      "id": 3178223446,
      "node_id": "PRRC_kwDOSNUxQM69b9dW",
      "diff_hunk": "@@ -0,0 +1,219 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",",
      "path": "scripts/check-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "e57a3e77b95d64f124ff649240f857ab3c08af86",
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
      "body": "Fixed in `f026a90`. `check:issues` now accepts the documented `stage: spec` alias alongside `specification`, with a regression test proving `stage: spec` has no hard errors. Verified with `npm run verify`.",
      "created_at": "2026-05-03T14:05:20Z",
      "updated_at": "2026-05-03T14:05:20Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178223446",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178223446"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178223446"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178223446/reactions",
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
      "start_line": 34,
      "original_start_line": 33,
      "start_side": "RIGHT",
      "line": 40,
      "original_line": 39,
      "side": "RIGHT",
      "in_reply_to_id": 3178209571,
      "author_association": "OWNER",
      "original_position": 39,
      "position": 40,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178223473",
      "pull_request_review_id": 4216392909,
      "id": 3178223473,
      "node_id": "PRRC_kwDOSNUxQM69b9dx",
      "diff_hunk": "@@ -0,0 +1,263 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  let stderr = \"\";\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch (err) {\n+    const buf = (err as { stderr?: Buffer | string }).stderr;\n+    stderr = typeof buf === \"string\" ? buf : (buf?.toString() ?? \"\");\n+  }\n+  // gh exits non-zero for both \"issue not found\" and API/network failures.\n+  // Only treat genuine 404s as null; re-throw everything else so the caller\n+  // can abort rather than silently leaving metadata stale.\n+  if (/could not resolve|no issues match|not found/i.test(stderr)) {\n+    return null;\n+  }\n+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || \"unknown error\"}`);\n+}\n+\n+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {\n+  const map = new Map<number, GitHubIssue>();\n+  for (const n of numbers) {\n+    const issue = fetchGitHubIssue(n);\n+    if (issue) map.set(n, issue);\n+  }\n+  return map;\n+}\n+\n+function deriveRoadmapStatus(ghState: string, labels: string[]): string {\n+  if (labels.includes(\"shipped\") || labels.includes(\"released\")) return \"shipped\";\n+  if (labels.includes(\"in-review\") || labels.includes(\"review\")) return \"in-review\";\n+  if (labels.includes(\"in-progress\") || labels.includes(\"wip\")) return \"in-progress\";\n+  if (ghState === \"CLOSED\") return \"shipped\";\n+  return \"planned\";\n+}\n+\n+function today(): string {\n+  return new Date().toISOString().slice(0, 10);\n+}\n+\n+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {\n+  let result = raw;\n+  for (const [key, value] of Object.entries(patches)) {\n+    const serialized =\n+      value === null\n+        ? \"null\"\n+        : Array.isArray(value)\n+          ? value.length === 0\n+            ? \"[]\"\n+            : `[${(value as string[]).map((v) => `\"${v}\"`).join(\", \")}]`",
      "path": "scripts/sync-issues.ts",
      "commit_id": "e57a3e77b95d64f124ff649240f857ab3c08af86",
      "original_commit_id": "e57a3e77b95d64f124ff649240f857ab3c08af86",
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
      "body": "Fixed in `f026a90`. `sync:issues` now uses a shared issue frontmatter serializer that escapes quotes and backslashes inside array items before writing `labels` / `assignees`; added serializer regression tests. Verified with `npm run verify`.",
      "created_at": "2026-05-03T14:05:21Z",
      "updated_at": "2026-05-03T14:05:21Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178223473",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178223473"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178223473"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178223473/reactions",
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
      "original_line": 115,
      "side": "RIGHT",
      "in_reply_to_id": 3178209574,
      "author_association": "OWNER",
      "original_position": 115,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178228059",
      "pull_request_review_id": 4216396394,
      "id": 3178228059,
      "node_id": "PRRC_kwDOSNUxQM69b-lb",
      "diff_hunk": "@@ -0,0 +1,249 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+import { serializeIssueFrontmatterValue } from \"./lib/issue-frontmatter.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  let stderr = \"\";\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch (err) {\n+    const buf = (err as { stderr?: Buffer | string }).stderr;\n+    stderr = typeof buf === \"string\" ? buf : (buf?.toString() ?? \"\");\n+  }\n+  // gh exits non-zero for both \"issue not found\" and API/network failures.\n+  // Only treat genuine 404s as null; re-throw everything else so the caller\n+  // can abort rather than silently leaving metadata stale.\n+  if (/could not resolve|no issues match|not found/i.test(stderr)) {",
      "path": "scripts/sync-issues.ts",
      "commit_id": "f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a",
      "original_commit_id": "f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Fail sync on transport errors instead of treating as missing**\n\nThe not-found fallback currently matches `could not resolve`, which also appears in DNS/network failures; in those cases `fetchGitHubIssue` returns `null` and the caller reports the issue as missing instead of aborting. That silently skips updates and leaves local metadata stale whenever GitHub is temporarily unreachable, contradicting the intended \"re-throw everything else\" behavior in the comment above. Limit this branch to true not-found responses and throw on connectivity/API errors.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T14:08:53Z",
      "updated_at": "2026-05-03T14:08:53Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178228059",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178228059"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178228059"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178228059/reactions",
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
      "original_line": 80,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 80,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178228061",
      "pull_request_review_id": 4216396394,
      "id": 3178228061,
      "node_id": "PRRC_kwDOSNUxQM69b-ld",
      "diff_hunk": "@@ -0,0 +1,220 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"spec\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (isMissingRequiredValue(data[key])) {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);\n+      }\n+    }\n+\n+    // Type validation for required scalar keys\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      const value = data[key];\n+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {\n+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);\n+      }\n+    }\n+\n+    // Nullable key checks (must be present in the file, but null is allowed)\n+    for (const key of NULLABLE_FRONTMATTER_KEYS) {\n+      if (!(key in data)) {\n+        errors.push(`${rel}: missing frontmatter key \"${key}\" (may be null)`);\n+      }\n+    }\n+\n+    // Type validation for nullable keys\n+    const issueNum = data[\"issue_number\"];\n+    if (issueNum !== null && issueNum !== undefined && typeof issueNum !== \"number\") {\n+      errors.push(`${rel}: issue_number must be an integer or null, got ${JSON.stringify(issueNum)}`);\n+    }\n+    const labels = data[\"labels\"];\n+    if (labels !== null && labels !== undefined && !Array.isArray(labels)) {\n+      errors.push(`${rel}: labels must be an array or null, got ${JSON.stringify(labels)}`);\n+    }\n+    const assignees = data[\"assignees\"];\n+    if (assignees !== null && assignees !== undefined && !Array.isArray(assignees)) {\n+      errors.push(`${rel}: assignees must be an array or null, got ${JSON.stringify(assignees)}`);\n+    }\n+    const milestone = data[\"milestone\"];\n+    if (milestone !== null && milestone !== undefined && typeof milestone !== \"string\") {\n+      errors.push(`${rel}: milestone must be a string or null, got ${JSON.stringify(milestone)}`);\n+    }\n+    const githubUrl = data[\"github_url\"];\n+    if (githubUrl !== null && githubUrl !== undefined && typeof githubUrl !== \"string\") {\n+      errors.push(`${rel}: github_url must be a string or null, got ${JSON.stringify(githubUrl)}`);\n+    }\n+\n+    // Enum validation\n+    const rs = data[\"roadmap_status\"];\n+    if (rs !== undefined && rs !== null && !VALID_ROADMAP_STATUSES.has(rs as string)) {\n+      errors.push(\n+        `${rel}: invalid roadmap_status \"${rs}\" — must be one of: ${[...VALID_ROADMAP_STATUSES].join(\", \")}`,\n+      );\n+    }\n+\n+    const t = data[\"type\"];\n+    if (t !== undefined && t !== null && !VALID_TYPES.has(t as string)) {\n+      errors.push(\n+        `${rel}: invalid type \"${t}\" — must be one of: ${[...VALID_TYPES].join(\", \")}`,\n+      );\n+    }\n+\n+    const st = data[\"stage\"];\n+    if (st !== undefined && st !== null && !VALID_STAGES.has(st as string)) {\n+      errors.push(\n+        `${rel}: invalid stage \"${st}\" — must be one of: ${[...VALID_STAGES].join(\", \")}`,\n+      );\n+    }\n+\n+    const slug = data[\"feature_slug\"];\n+    if (slug && typeof slug === \"string\") {\n+      issuesBySrcSlug.set(slug, rel);\n+    }\n+  }\n+}\n+\n+// 3. Warn for specs without a linked issue\n+for (const slug of specSlugs) {\n+  if (!issuesBySrcSlug.has(slug)) {\n+    warnings.push(\n+      `specs/${slug}/ has no linked issue — create issues/0-${slug}.md from templates/issue-template.md`,\n+    );\n+  }\n+}\n+\n+// Output\n+if (wantsJson) {\n+  console.log(JSON.stringify({ errors, warnings }, null, 2));\n+} else {\n+  for (const w of warnings) console.warn(`[warn] check:issues: ${w}`);\n+  for (const e of errors) console.error(`[error] check:issues: ${e}`);\n+\n+  if (errors.length === 0 && warnings.length === 0) {\n+    console.log(\"check:issues: ok\");\n+  } else if (errors.length === 0) {\n+    console.log(`check:issues: ${warnings.length} warning(s) — no hard errors`);\n+  }\n+}\n+\n+// Malformed frontmatter = hard fail; missing issues = warn only (exit 0)\n+if (errors.length > 0) {\n+  process.exit(1);\n+}\n+\n+function isMissingRequiredValue(value: unknown): boolean {\n+  return (\n+    value === undefined ||\n+    value === null ||\n+    value === \"\" ||\n+    (isPlainObject(value) && Object.keys(value).length === 0)\n+  );\n+}\n+\n+function isPlainObject(value: unknown): value is Record<string, unknown> {\n+  return typeof value === \"object\" && value !== null && !Array.isArray(value);\n+}\n+\n+function isRequiredScalarValue(value: unknown): value is string {\n+  return typeof value === \"string\" && !/^[\\[{].*[\\]}]$/.test(value.trim());",
      "path": "scripts/check-issues.ts",
      "commit_id": "f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a",
      "original_commit_id": "f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Accept bracketed scalar strings in required frontmatter**\n\nThe scalar check rejects any string that starts with `[`/`{` and ends with `]`/`}`, so legitimate values like `\"[RFC] Improve onboarding\"` are treated as non-scalar even though they are valid strings. This causes `check:issues` to hard-fail on valid issue metadata whenever bracketed notation is used in required fields such as `title`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T14:08:53Z",
      "updated_at": "2026-05-03T14:08:53Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178228061",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178228061"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178228061"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178228061/reactions",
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
      "original_line": 219,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 219,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178239350",
      "pull_request_review_id": 4216405003,
      "id": 3178239350,
      "node_id": "PRRC_kwDOSNUxQM69cBV2",
      "diff_hunk": "@@ -0,0 +1,249 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+import { serializeIssueFrontmatterValue } from \"./lib/issue-frontmatter.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  let stderr = \"\";\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch (err) {\n+    const buf = (err as { stderr?: Buffer | string }).stderr;\n+    stderr = typeof buf === \"string\" ? buf : (buf?.toString() ?? \"\");\n+  }\n+  // gh exits non-zero for both \"issue not found\" and API/network failures.\n+  // Only treat genuine 404s as null; re-throw everything else so the caller\n+  // can abort rather than silently leaving metadata stale.\n+  if (/could not resolve|no issues match|not found/i.test(stderr)) {",
      "path": "scripts/sync-issues.ts",
      "commit_id": "f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a",
      "original_commit_id": "f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a",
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
      "body": "Fixed in `63d42caf69846edb74ee9bbcad605f13c4eb69a4`. `sync:issues` now uses a narrower missing-issue classifier and no longer treats `could not resolve` transport errors as missing issues; those rethrow and abort the sync. Verified with `npm run verify`.",
      "created_at": "2026-05-03T14:18:01Z",
      "updated_at": "2026-05-03T14:18:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178239350",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178239350"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178239350"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178239350/reactions",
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
      "original_line": 80,
      "side": "RIGHT",
      "in_reply_to_id": 3178228059,
      "author_association": "OWNER",
      "original_position": 80,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178239442",
      "pull_request_review_id": 4216405094,
      "id": 3178239442,
      "node_id": "PRRC_kwDOSNUxQM69cBXS",
      "diff_hunk": "@@ -0,0 +1,220 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0030 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"spec\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (isMissingRequiredValue(data[key])) {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);\n+      }\n+    }\n+\n+    // Type validation for required scalar keys\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      const value = data[key];\n+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {\n+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);\n+      }\n+    }\n+\n+    // Nullable key checks (must be present in the file, but null is allowed)\n+    for (const key of NULLABLE_FRONTMATTER_KEYS) {\n+      if (!(key in data)) {\n+        errors.push(`${rel}: missing frontmatter key \"${key}\" (may be null)`);\n+      }\n+    }\n+\n+    // Type validation for nullable keys\n+    const issueNum = data[\"issue_number\"];\n+    if (issueNum !== null && issueNum !== undefined && typeof issueNum !== \"number\") {\n+      errors.push(`${rel}: issue_number must be an integer or null, got ${JSON.stringify(issueNum)}`);\n+    }\n+    const labels = data[\"labels\"];\n+    if (labels !== null && labels !== undefined && !Array.isArray(labels)) {\n+      errors.push(`${rel}: labels must be an array or null, got ${JSON.stringify(labels)}`);\n+    }\n+    const assignees = data[\"assignees\"];\n+    if (assignees !== null && assignees !== undefined && !Array.isArray(assignees)) {\n+      errors.push(`${rel}: assignees must be an array or null, got ${JSON.stringify(assignees)}`);\n+    }\n+    const milestone = data[\"milestone\"];\n+    if (milestone !== null && milestone !== undefined && typeof milestone !== \"string\") {\n+      errors.push(`${rel}: milestone must be a string or null, got ${JSON.stringify(milestone)}`);\n+    }\n+    const githubUrl = data[\"github_url\"];\n+    if (githubUrl !== null && githubUrl !== undefined && typeof githubUrl !== \"string\") {\n+      errors.push(`${rel}: github_url must be a string or null, got ${JSON.stringify(githubUrl)}`);\n+    }\n+\n+    // Enum validation\n+    const rs = data[\"roadmap_status\"];\n+    if (rs !== undefined && rs !== null && !VALID_ROADMAP_STATUSES.has(rs as string)) {\n+      errors.push(\n+        `${rel}: invalid roadmap_status \"${rs}\" — must be one of: ${[...VALID_ROADMAP_STATUSES].join(\", \")}`,\n+      );\n+    }\n+\n+    const t = data[\"type\"];\n+    if (t !== undefined && t !== null && !VALID_TYPES.has(t as string)) {\n+      errors.push(\n+        `${rel}: invalid type \"${t}\" — must be one of: ${[...VALID_TYPES].join(\", \")}`,\n+      );\n+    }\n+\n+    const st = data[\"stage\"];\n+    if (st !== undefined && st !== null && !VALID_STAGES.has(st as string)) {\n+      errors.push(\n+        `${rel}: invalid stage \"${st}\" — must be one of: ${[...VALID_STAGES].join(\", \")}`,\n+      );\n+    }\n+\n+    const slug = data[\"feature_slug\"];\n+    if (slug && typeof slug === \"string\") {\n+      issuesBySrcSlug.set(slug, rel);\n+    }\n+  }\n+}\n+\n+// 3. Warn for specs without a linked issue\n+for (const slug of specSlugs) {\n+  if (!issuesBySrcSlug.has(slug)) {\n+    warnings.push(\n+      `specs/${slug}/ has no linked issue — create issues/0-${slug}.md from templates/issue-template.md`,\n+    );\n+  }\n+}\n+\n+// Output\n+if (wantsJson) {\n+  console.log(JSON.stringify({ errors, warnings }, null, 2));\n+} else {\n+  for (const w of warnings) console.warn(`[warn] check:issues: ${w}`);\n+  for (const e of errors) console.error(`[error] check:issues: ${e}`);\n+\n+  if (errors.length === 0 && warnings.length === 0) {\n+    console.log(\"check:issues: ok\");\n+  } else if (errors.length === 0) {\n+    console.log(`check:issues: ${warnings.length} warning(s) — no hard errors`);\n+  }\n+}\n+\n+// Malformed frontmatter = hard fail; missing issues = warn only (exit 0)\n+if (errors.length > 0) {\n+  process.exit(1);\n+}\n+\n+function isMissingRequiredValue(value: unknown): boolean {\n+  return (\n+    value === undefined ||\n+    value === null ||\n+    value === \"\" ||\n+    (isPlainObject(value) && Object.keys(value).length === 0)\n+  );\n+}\n+\n+function isPlainObject(value: unknown): value is Record<string, unknown> {\n+  return typeof value === \"object\" && value !== null && !Array.isArray(value);\n+}\n+\n+function isRequiredScalarValue(value: unknown): value is string {\n+  return typeof value === \"string\" && !/^[\\[{].*[\\]}]$/.test(value.trim());",
      "path": "scripts/check-issues.ts",
      "commit_id": "f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a",
      "original_commit_id": "f026a90d0aa4e87b1e9bd08dfe3ddd34d05d770a",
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
      "body": "Fixed in `63d42caf69846edb74ee9bbcad605f13c4eb69a4`. `check:issues` now accepts quoted bracketed scalar strings such as `\"[RFC] ...\"` while still rejecting inline object-shaped required values; added regression coverage. Verified with `npm run verify`.",
      "created_at": "2026-05-03T14:18:06Z",
      "updated_at": "2026-05-03T14:18:06Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178239442",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178239442"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178239442"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178239442/reactions",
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
      "original_line": 219,
      "side": "RIGHT",
      "in_reply_to_id": 3178228061,
      "author_association": "OWNER",
      "original_position": 219,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178245587",
      "pull_request_review_id": 4216409580,
      "id": 3178245587,
      "node_id": "PRRC_kwDOSNUxQM69cC3T",
      "diff_hunk": "@@ -0,0 +1,29 @@\n+/**\n+ * Serialize values for the local issues/ frontmatter mirror.\n+ *\n+ * The serializer only covers the schema shapes written by sync:issues:\n+ * nulls, string arrays, strings, numbers, and booleans.\n+ */\n+export function serializeIssueFrontmatterValue(value: unknown): string {\n+  if (value === null) return \"null\";\n+  if (Array.isArray(value)) {\n+    if (value.length === 0) return \"[]\";\n+    return `[${value.map((item) => `\"${escapeYamlDoubleQuoted(String(item))}\"`).join(\", \")}]`;\n+  }\n+  if (typeof value === \"string\") {\n+    return needsYamlQuoting(value) ? `\"${escapeYamlDoubleQuoted(value)}\"` : value;\n+  }\n+  return String(value);\n+}\n+\n+export function isMissingGitHubIssueError(stderr: string): boolean {\n+  return /\\b(no issues match|not found)\\b/i.test(stderr);",
      "path": "scripts/lib/issue-frontmatter.ts",
      "commit_id": "63d42caf69846edb74ee9bbcad605f13c4eb69a4",
      "original_commit_id": "63d42caf69846edb74ee9bbcad605f13c4eb69a4",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Narrow missing-issue detection to true issue-404 cases**\n\nThe `isMissingGitHubIssueError` predicate treats any stderr containing `not found` as a missing issue, which also matches repository/access failures (for example wrong repo context or insufficient token scope). In those cases `sync:issues` will silently skip updates as if issues were deleted instead of failing fast, leaving metadata stale and masking a broken GitHub connection.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T14:22:43Z",
      "updated_at": "2026-05-03T14:22:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178245587",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178245587"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178245587"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178245587/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178245591",
      "pull_request_review_id": 4216409580,
      "id": 3178245591,
      "node_id": "PRRC_kwDOSNUxQM69cC3X",
      "diff_hunk": "@@ -0,0 +1,252 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+import {\n+  isMissingGitHubIssueError,\n+  serializeIssueFrontmatterValue,\n+} from \"./lib/issue-frontmatter.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  let stderr = \"\";\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch (err) {\n+    const buf = (err as { stderr?: Buffer | string }).stderr;\n+    stderr = typeof buf === \"string\" ? buf : (buf?.toString() ?? \"\");\n+  }\n+  // gh exits non-zero for both \"issue not found\" and API/network failures.\n+  // Only treat genuine 404s as null; re-throw everything else so the caller\n+  // can abort rather than silently leaving metadata stale.\n+  if (isMissingGitHubIssueError(stderr)) {\n+    return null;\n+  }\n+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || \"unknown error\"}`);\n+}\n+\n+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {\n+  const map = new Map<number, GitHubIssue>();\n+  for (const n of numbers) {\n+    const issue = fetchGitHubIssue(n);\n+    if (issue) map.set(n, issue);\n+  }\n+  return map;\n+}\n+\n+function deriveRoadmapStatus(ghState: string, labels: string[]): string {\n+  if (labels.includes(\"shipped\") || labels.includes(\"released\")) return \"shipped\";\n+  if (labels.includes(\"in-review\") || labels.includes(\"review\")) return \"in-review\";\n+  if (labels.includes(\"in-progress\") || labels.includes(\"wip\")) return \"in-progress\";\n+  if (ghState === \"CLOSED\") return \"shipped\";\n+  return \"planned\";\n+}\n+\n+function today(): string {\n+  return new Date().toISOString().slice(0, 10);\n+}\n+\n+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {\n+  let result = raw;\n+  for (const [key, value] of Object.entries(patches)) {\n+    const serialized = serializeIssueFrontmatterValue(value);\n+\n+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\\\s*).*$`, \"m\");\n+    if (linePattern.test(result)) {\n+      result = result.replace(linePattern, `$1${serialized}`);\n+    }\n+  }\n+  return result;\n+}\n+\n+function escapeRe(s: string): string {\n+  return s.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\n+}\n+\n+function rebuildDocument(fm: string, body: string): string {\n+  return `---\\n${fm}\\n---\\n${body}`;\n+}\n+\n+const results: { file: string; changes: string[]; skipped?: string }[] = [];\n+\n+const ghCheck = ghAvailable();\n+if (!ghCheck.ok) {\n+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);\n+  process.exit(1);\n+}\n+\n+const issueFiles = walkFiles(\"issues\", (f) => {\n+  const base = path.basename(f);\n+  return base.endsWith(\".md\") && base !== \"README.md\";\n+});\n+\n+// First pass: collect issue numbers referenced by local files.\n+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };\n+const fileMetas: FileMeta[] = [];\n+const issueNumbers: number[] = [];\n+\n+for (const filePath of issueFiles) {\n+  const rel = relativeToRoot(filePath);\n+  const text = readText(filePath);\n+  const parsed = extractFrontmatter(text);\n+  if (!parsed) {\n+    results.push({ file: rel, changes: [], skipped: \"no frontmatter\" });\n+    continue;\n+  }\n+  const data = parseSimpleYaml(parsed.raw);",
      "path": "scripts/sync-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "63d42caf69846edb74ee9bbcad605f13c4eb69a4",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Avoid flow-array parsing for labels with embedded commas**\n\n`sync:issues` parses frontmatter via `parseSimpleYaml`, which splits flow arrays on commas without respecting quotes. If a GitHub label contains a comma (valid on GitHub), a stored value like `[\"priority,high\"]` is read back as two labels, causing false drift and repeated rewrites on every sync run.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T14:22:43Z",
      "updated_at": "2026-05-03T14:22:43Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178245591",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178245591"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178245591"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178245591/reactions",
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
      "line": 159,
      "original_line": 157,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 157,
      "position": 159,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178250438",
      "pull_request_review_id": 4216413126,
      "id": 3178250438,
      "node_id": "PRRC_kwDOSNUxQM69cEDG",
      "diff_hunk": "@@ -0,0 +1,29 @@\n+/**\n+ * Serialize values for the local issues/ frontmatter mirror.\n+ *\n+ * The serializer only covers the schema shapes written by sync:issues:\n+ * nulls, string arrays, strings, numbers, and booleans.\n+ */\n+export function serializeIssueFrontmatterValue(value: unknown): string {\n+  if (value === null) return \"null\";\n+  if (Array.isArray(value)) {\n+    if (value.length === 0) return \"[]\";\n+    return `[${value.map((item) => `\"${escapeYamlDoubleQuoted(String(item))}\"`).join(\", \")}]`;\n+  }\n+  if (typeof value === \"string\") {\n+    return needsYamlQuoting(value) ? `\"${escapeYamlDoubleQuoted(value)}\"` : value;\n+  }\n+  return String(value);\n+}\n+\n+export function isMissingGitHubIssueError(stderr: string): boolean {\n+  return /\\b(no issues match|not found)\\b/i.test(stderr);",
      "path": "scripts/lib/issue-frontmatter.ts",
      "commit_id": "63d42caf69846edb74ee9bbcad605f13c4eb69a4",
      "original_commit_id": "63d42caf69846edb74ee9bbcad605f13c4eb69a4",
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
      "body": "Fixed in `abd5c8b4e34c4bee183cbfbd73bdc075bf773eb3`. `isMissingGitHubIssueError` now matches the concrete `gh issue view` missing-issue GraphQL message and issue-specific not-found wording, while leaving generic repository/access `not found` errors to abort the sync. Verified with `npm run verify`.",
      "created_at": "2026-05-03T14:26:20Z",
      "updated_at": "2026-05-03T14:26:20Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178250438",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178250438"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178250438"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178250438/reactions",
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
      "in_reply_to_id": 3178245587,
      "author_association": "OWNER",
      "original_position": 20,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178250537",
      "pull_request_review_id": 4216413212,
      "id": 3178250537,
      "node_id": "PRRC_kwDOSNUxQM69cEEp",
      "diff_hunk": "@@ -0,0 +1,252 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+import {\n+  isMissingGitHubIssueError,\n+  serializeIssueFrontmatterValue,\n+} from \"./lib/issue-frontmatter.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  let stderr = \"\";\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch (err) {\n+    const buf = (err as { stderr?: Buffer | string }).stderr;\n+    stderr = typeof buf === \"string\" ? buf : (buf?.toString() ?? \"\");\n+  }\n+  // gh exits non-zero for both \"issue not found\" and API/network failures.\n+  // Only treat genuine 404s as null; re-throw everything else so the caller\n+  // can abort rather than silently leaving metadata stale.\n+  if (isMissingGitHubIssueError(stderr)) {\n+    return null;\n+  }\n+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || \"unknown error\"}`);\n+}\n+\n+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {\n+  const map = new Map<number, GitHubIssue>();\n+  for (const n of numbers) {\n+    const issue = fetchGitHubIssue(n);\n+    if (issue) map.set(n, issue);\n+  }\n+  return map;\n+}\n+\n+function deriveRoadmapStatus(ghState: string, labels: string[]): string {\n+  if (labels.includes(\"shipped\") || labels.includes(\"released\")) return \"shipped\";\n+  if (labels.includes(\"in-review\") || labels.includes(\"review\")) return \"in-review\";\n+  if (labels.includes(\"in-progress\") || labels.includes(\"wip\")) return \"in-progress\";\n+  if (ghState === \"CLOSED\") return \"shipped\";\n+  return \"planned\";\n+}\n+\n+function today(): string {\n+  return new Date().toISOString().slice(0, 10);\n+}\n+\n+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {\n+  let result = raw;\n+  for (const [key, value] of Object.entries(patches)) {\n+    const serialized = serializeIssueFrontmatterValue(value);\n+\n+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\\\s*).*$`, \"m\");\n+    if (linePattern.test(result)) {\n+      result = result.replace(linePattern, `$1${serialized}`);\n+    }\n+  }\n+  return result;\n+}\n+\n+function escapeRe(s: string): string {\n+  return s.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\n+}\n+\n+function rebuildDocument(fm: string, body: string): string {\n+  return `---\\n${fm}\\n---\\n${body}`;\n+}\n+\n+const results: { file: string; changes: string[]; skipped?: string }[] = [];\n+\n+const ghCheck = ghAvailable();\n+if (!ghCheck.ok) {\n+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);\n+  process.exit(1);\n+}\n+\n+const issueFiles = walkFiles(\"issues\", (f) => {\n+  const base = path.basename(f);\n+  return base.endsWith(\".md\") && base !== \"README.md\";\n+});\n+\n+// First pass: collect issue numbers referenced by local files.\n+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };\n+const fileMetas: FileMeta[] = [];\n+const issueNumbers: number[] = [];\n+\n+for (const filePath of issueFiles) {\n+  const rel = relativeToRoot(filePath);\n+  const text = readText(filePath);\n+  const parsed = extractFrontmatter(text);\n+  if (!parsed) {\n+    results.push({ file: rel, changes: [], skipped: \"no frontmatter\" });\n+    continue;\n+  }\n+  const data = parseSimpleYaml(parsed.raw);",
      "path": "scripts/sync-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "63d42caf69846edb74ee9bbcad605f13c4eb69a4",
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
      "body": "Fixed in `abd5c8b4e34c4bee183cbfbd73bdc075bf773eb3`. `parseSimpleYaml` now splits flow arrays with quote awareness, so values like `[\"priority,high\"]` parse as one label and do not cause repeated sync drift; added regression coverage. Verified with `npm run verify`.",
      "created_at": "2026-05-03T14:26:25Z",
      "updated_at": "2026-05-03T14:26:25Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178250537",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178250537"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178250537"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178250537/reactions",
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
      "line": 159,
      "original_line": 157,
      "side": "RIGHT",
      "in_reply_to_id": 3178245591,
      "author_association": "OWNER",
      "original_position": 157,
      "position": 159,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178410937",
      "pull_request_review_id": 4216541867,
      "id": 3178410937,
      "node_id": "PRRC_kwDOSNUxQM69crO5",
      "diff_hunk": "@@ -0,0 +1,254 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+import {\n+  isMissingGitHubIssueError,\n+  serializeIssueFrontmatterValue,\n+} from \"./lib/issue-frontmatter.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  let stderr = \"\";\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch (err) {\n+    const buf = (err as { stderr?: Buffer | string }).stderr;\n+    stderr = typeof buf === \"string\" ? buf : (buf?.toString() ?? \"\");\n+  }\n+  // gh exits non-zero for both \"issue not found\" and API/network failures.\n+  // Only treat genuine 404s as null; re-throw everything else so the caller\n+  // can abort rather than silently leaving metadata stale.\n+  if (isMissingGitHubIssueError(stderr)) {\n+    return null;\n+  }\n+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || \"unknown error\"}`);\n+}\n+\n+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {\n+  const map = new Map<number, GitHubIssue>();\n+  for (const n of numbers) {\n+    const issue = fetchGitHubIssue(n);\n+    if (issue) map.set(n, issue);\n+  }\n+  return map;\n+}\n+\n+function deriveRoadmapStatus(ghState: string, labels: string[]): string {\n+  if (labels.includes(\"shipped\") || labels.includes(\"released\")) return \"shipped\";\n+  if (labels.includes(\"in-review\") || labels.includes(\"review\")) return \"in-review\";\n+  if (labels.includes(\"in-progress\") || labels.includes(\"wip\")) return \"in-progress\";\n+  // CLOSED without a shipped/released label means won't-fix, duplicate, or not-planned —\n+  // map to \"cancelled\" so a closed-not-shipped issue doesn't become \"shipped\" on next sync.\n+  if (ghState === \"CLOSED\") return \"cancelled\";\n+  return \"planned\";\n+}\n+\n+function today(): string {\n+  return new Date().toISOString().slice(0, 10);\n+}\n+\n+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {\n+  let result = raw;\n+  for (const [key, value] of Object.entries(patches)) {\n+    const serialized = serializeIssueFrontmatterValue(value);\n+\n+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\\\s*).*$`, \"m\");\n+    if (linePattern.test(result)) {\n+      result = result.replace(linePattern, `$1${serialized}`);\n+    }\n+  }\n+  return result;\n+}\n+\n+function escapeRe(s: string): string {\n+  return s.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\n+}\n+\n+function rebuildDocument(fm: string, body: string): string {\n+  return `---\\n${fm}\\n---\\n${body}`;\n+}\n+\n+const results: { file: string; changes: string[]; skipped?: string }[] = [];\n+\n+const ghCheck = ghAvailable();\n+if (!ghCheck.ok) {\n+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);\n+  process.exit(1);\n+}\n+\n+const issueFiles = walkFiles(\"issues\", (f) => {\n+  const base = path.basename(f);\n+  return base.endsWith(\".md\") && base !== \"README.md\";\n+});\n+\n+// First pass: collect issue numbers referenced by local files.\n+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };\n+const fileMetas: FileMeta[] = [];\n+const issueNumbers: number[] = [];\n+\n+for (const filePath of issueFiles) {\n+  const rel = relativeToRoot(filePath);\n+  const text = readText(filePath);\n+  const parsed = extractFrontmatter(text);\n+  if (!parsed) {\n+    results.push({ file: rel, changes: [], skipped: \"no frontmatter\" });\n+    continue;\n+  }\n+  const data = parseSimpleYaml(parsed.raw);\n+  const issueNumber = typeof data[\"issue_number\"] === \"number\" ? data[\"issue_number\"] : null;\n+  fileMetas.push({ filePath, rel, parsed, data, issueNumber });\n+  if (issueNumber) issueNumbers.push(issueNumber);\n+}\n+\n+// Second pass: fetch exactly the issues referenced locally (no pagination limit).\n+let ghIssues: Map<number, GitHubIssue>;\n+try {\n+  ghIssues = fetchGitHubIssues(issueNumbers);\n+} catch (err) {\n+  console.error(`sync:issues: ${err instanceof Error ? err.message : err}`);\n+  process.exit(1);\n+}\n+\n+for (const { filePath, rel, parsed, data, issueNumber } of fileMetas) {\n+  if (!issueNumber) {\n+    results.push({ file: rel, changes: [], skipped: \"issue_number is null (not yet pushed to GitHub)\" });",
      "path": "scripts/sync-issues.ts",
      "commit_id": "bf4d6e04a2ad837003a14376c6b7175755ec117f",
      "original_commit_id": "bf4d6e04a2ad837003a14376c6b7175755ec117f",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Check `issue_number` against null, not truthiness**\n\nThe sync loop treats any falsy `issue_number` as \"not yet pushed\" (`!issueNumber`), so a numeric `0` is silently skipped instead of being surfaced as invalid metadata. Because `check:issues` currently accepts any numeric `issue_number`, a file with `issue_number: 0` will pass validation but never sync, leaving roadmap metadata stale without a hard failure. Compare explicitly to `null`/`undefined` here (and/or reject `0` in validation) so malformed placeholders cannot be silently ignored.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T16:29:46Z",
      "updated_at": "2026-05-03T16:29:46Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178410937",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178410937"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178410937"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178410937/reactions",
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
      "original_start_line": 175,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 176,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 176,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178435624",
      "pull_request_review_id": 4216560245,
      "id": 3178435624,
      "node_id": "PRRC_kwDOSNUxQM69cxQo",
      "diff_hunk": "@@ -0,0 +1,254 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0031 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+import {\n+  isMissingGitHubIssueError,\n+  serializeIssueFrontmatterValue,\n+} from \"./lib/issue-frontmatter.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  let stderr = \"\";\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch (err) {\n+    const buf = (err as { stderr?: Buffer | string }).stderr;\n+    stderr = typeof buf === \"string\" ? buf : (buf?.toString() ?? \"\");\n+  }\n+  // gh exits non-zero for both \"issue not found\" and API/network failures.\n+  // Only treat genuine 404s as null; re-throw everything else so the caller\n+  // can abort rather than silently leaving metadata stale.\n+  if (isMissingGitHubIssueError(stderr)) {\n+    return null;\n+  }\n+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || \"unknown error\"}`);\n+}\n+\n+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {\n+  const map = new Map<number, GitHubIssue>();\n+  for (const n of numbers) {\n+    const issue = fetchGitHubIssue(n);\n+    if (issue) map.set(n, issue);\n+  }\n+  return map;\n+}\n+\n+function deriveRoadmapStatus(ghState: string, labels: string[]): string {\n+  if (labels.includes(\"shipped\") || labels.includes(\"released\")) return \"shipped\";\n+  if (labels.includes(\"in-review\") || labels.includes(\"review\")) return \"in-review\";\n+  if (labels.includes(\"in-progress\") || labels.includes(\"wip\")) return \"in-progress\";\n+  // CLOSED without a shipped/released label means won't-fix, duplicate, or not-planned —\n+  // map to \"cancelled\" so a closed-not-shipped issue doesn't become \"shipped\" on next sync.\n+  if (ghState === \"CLOSED\") return \"cancelled\";\n+  return \"planned\";\n+}\n+\n+function today(): string {\n+  return new Date().toISOString().slice(0, 10);\n+}\n+\n+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {\n+  let result = raw;\n+  for (const [key, value] of Object.entries(patches)) {\n+    const serialized = serializeIssueFrontmatterValue(value);\n+\n+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\\\s*).*$`, \"m\");\n+    if (linePattern.test(result)) {\n+      result = result.replace(linePattern, `$1${serialized}`);\n+    }\n+  }\n+  return result;\n+}\n+\n+function escapeRe(s: string): string {\n+  return s.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\n+}\n+\n+function rebuildDocument(fm: string, body: string): string {\n+  return `---\\n${fm}\\n---\\n${body}`;\n+}\n+\n+const results: { file: string; changes: string[]; skipped?: string }[] = [];\n+\n+const ghCheck = ghAvailable();\n+if (!ghCheck.ok) {\n+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);\n+  process.exit(1);\n+}\n+\n+const issueFiles = walkFiles(\"issues\", (f) => {\n+  const base = path.basename(f);\n+  return base.endsWith(\".md\") && base !== \"README.md\";\n+});\n+\n+// First pass: collect issue numbers referenced by local files.\n+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };\n+const fileMetas: FileMeta[] = [];\n+const issueNumbers: number[] = [];\n+\n+for (const filePath of issueFiles) {\n+  const rel = relativeToRoot(filePath);\n+  const text = readText(filePath);\n+  const parsed = extractFrontmatter(text);\n+  if (!parsed) {\n+    results.push({ file: rel, changes: [], skipped: \"no frontmatter\" });\n+    continue;\n+  }\n+  const data = parseSimpleYaml(parsed.raw);\n+  const issueNumber = typeof data[\"issue_number\"] === \"number\" ? data[\"issue_number\"] : null;\n+  fileMetas.push({ filePath, rel, parsed, data, issueNumber });\n+  if (issueNumber !== null && issueNumber > 0) issueNumbers.push(issueNumber);\n+}\n+\n+// Second pass: fetch exactly the issues referenced locally (no pagination limit).\n+let ghIssues: Map<number, GitHubIssue>;\n+try {\n+  ghIssues = fetchGitHubIssues(issueNumbers);\n+} catch (err) {\n+  console.error(`sync:issues: ${err instanceof Error ? err.message : err}`);\n+  process.exit(1);\n+}\n+\n+for (const { filePath, rel, parsed, data, issueNumber } of fileMetas) {\n+  if (issueNumber === null || issueNumber === 0) {\n+    results.push({ file: rel, changes: [], skipped: \"issue_number is null or 0 (not yet pushed to GitHub)\" });\n+    continue;\n+  }\n+\n+  const gh = ghIssues.get(issueNumber);\n+  if (!gh) {\n+    results.push({ file: rel, changes: [], skipped: `GitHub issue #${issueNumber} not found in repository` });\n+    continue;\n+  }\n+\n+  const labelNames = gh.labels.map((l) => l.name);\n+  const newRoadmapStatus = deriveRoadmapStatus(gh.state, labelNames);\n+  const newMilestone = gh.milestone?.title ?? null;\n+  const newAssignees = gh.assignees.map((a) => a.login);\n+\n+  const patches: Record<string, unknown> = {};\n+  const changes: string[] = [];\n+\n+  const currentStatus = data[\"roadmap_status\"] as string | undefined;\n+  if (currentStatus === \"cancelled\") {\n+    // preserve manual cancellation; sync cannot un-cancel a locally closed issue\n+  } else if (currentStatus !== newRoadmapStatus) {\n+    patches[\"roadmap_status\"] = newRoadmapStatus;\n+    changes.push(`roadmap_status: ${currentStatus} → ${newRoadmapStatus}`);\n+  }\n+\n+  const currentLabels = Array.isArray(data[\"labels\"]) ? (data[\"labels\"] as string[]) : [];\n+  if (JSON.stringify(currentLabels.sort()) !== JSON.stringify(labelNames.sort())) {\n+    patches[\"labels\"] = labelNames;\n+    changes.push(`labels updated`);\n+  }\n+\n+  const currentMilestone = data[\"milestone\"] === \"null\" || data[\"milestone\"] === null\n+    ? null\n+    : (data[\"milestone\"] as string | undefined) ?? null;\n+  if (currentMilestone !== newMilestone) {\n+    patches[\"milestone\"] = newMilestone;\n+    changes.push(`milestone: ${currentMilestone} → ${newMilestone}`);\n+  }\n+\n+  const currentAssignees = Array.isArray(data[\"assignees\"]) ? (data[\"assignees\"] as string[]) : [];\n+  if (JSON.stringify(currentAssignees.sort()) !== JSON.stringify(newAssignees.sort())) {\n+    patches[\"assignees\"] = newAssignees;\n+    changes.push(`assignees updated`);\n+  }\n+\n+  if (!data[\"github_url\"] || data[\"github_url\"] === \"null\") {\n+    patches[\"github_url\"] = gh.url;\n+    changes.push(`github_url set`);\n+  }",
      "path": "scripts/sync-issues.ts",
      "commit_id": "3af6b809197a15ecc9f89651510a124aad9f6737",
      "original_commit_id": "3af6b809197a15ecc9f89651510a124aad9f6737",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Refresh github_url whenever remote URL differs**\n\nThis branch only sets `github_url` when the field is empty, so `sync:issues` leaves stale URLs untouched after repo renames, transfers, or issue moves. In those scenarios the local mirror no longer reflects GitHub’s current canonical URL even though the script is meant to reconcile metadata from `gh issue view`; compare against `gh.url` and patch on mismatch, not just on null/missing values.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T16:50:37Z",
      "updated_at": "2026-05-03T16:50:37Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178435624",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178435624"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178435624"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178435624/reactions",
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
      "original_start_line": 222,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 225,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 225,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178435627",
      "pull_request_review_id": 4216560245,
      "id": 3178435627,
      "node_id": "PRRC_kwDOSNUxQM69cxQr",
      "diff_hunk": "@@ -0,0 +1,220 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0031 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+// \"specification\" is canonical (matches workflow-state-template.md and specorator.md §3.0).\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (isMissingRequiredValue(data[key])) {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);\n+      }\n+    }\n+\n+    // Type validation for required scalar keys\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      const value = data[key];\n+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {\n+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);\n+      }\n+    }\n+\n+    // Nullable key checks (must be present in the file, but null is allowed)\n+    for (const key of NULLABLE_FRONTMATTER_KEYS) {\n+      if (!(key in data)) {\n+        errors.push(`${rel}: missing frontmatter key \"${key}\" (may be null)`);\n+      }\n+    }\n+\n+    // Type validation for nullable keys\n+    const issueNum = data[\"issue_number\"];\n+    if (issueNum !== null && issueNum !== undefined && typeof issueNum !== \"number\") {\n+      errors.push(`${rel}: issue_number must be an integer or null, got ${JSON.stringify(issueNum)}`);\n+    }\n+    const labels = data[\"labels\"];\n+    if (labels !== null && labels !== undefined && !Array.isArray(labels)) {\n+      errors.push(`${rel}: labels must be an array or null, got ${JSON.stringify(labels)}`);\n+    }\n+    const assignees = data[\"assignees\"];\n+    if (assignees !== null && assignees !== undefined && !Array.isArray(assignees)) {\n+      errors.push(`${rel}: assignees must be an array or null, got ${JSON.stringify(assignees)}`);\n+    }\n+    const milestone = data[\"milestone\"];\n+    if (milestone !== null && milestone !== undefined && typeof milestone !== \"string\") {\n+      errors.push(`${rel}: milestone must be a string or null, got ${JSON.stringify(milestone)}`);\n+    }\n+    const githubUrl = data[\"github_url\"];\n+    if (githubUrl !== null && githubUrl !== undefined && typeof githubUrl !== \"string\") {\n+      errors.push(`${rel}: github_url must be a string or null, got ${JSON.stringify(githubUrl)}`);\n+    }\n+\n+    // Enum validation\n+    const rs = data[\"roadmap_status\"];\n+    if (rs !== undefined && rs !== null && !VALID_ROADMAP_STATUSES.has(rs as string)) {\n+      errors.push(\n+        `${rel}: invalid roadmap_status \"${rs}\" — must be one of: ${[...VALID_ROADMAP_STATUSES].join(\", \")}`,\n+      );\n+    }\n+\n+    const t = data[\"type\"];\n+    if (t !== undefined && t !== null && !VALID_TYPES.has(t as string)) {\n+      errors.push(\n+        `${rel}: invalid type \"${t}\" — must be one of: ${[...VALID_TYPES].join(\", \")}`,\n+      );\n+    }\n+\n+    const st = data[\"stage\"];\n+    if (st !== undefined && st !== null && !VALID_STAGES.has(st as string)) {\n+      errors.push(\n+        `${rel}: invalid stage \"${st}\" — must be one of: ${[...VALID_STAGES].join(\", \")}`,\n+      );\n+    }\n+\n+    const slug = data[\"feature_slug\"];\n+    if (slug && typeof slug === \"string\") {\n+      issuesBySrcSlug.set(slug, rel);\n+    }",
      "path": "scripts/check-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "3af6b809197a15ecc9f89651510a124aad9f6737",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Validate issue filename matches frontmatter identifiers**\n\nThe checker trusts `feature_slug` from frontmatter without verifying it against the `<number>-<slug>.md` filename, so malformed files can pass hard validation while pointing to the wrong feature/issue identity. That allows silent drift (e.g., `issues/42-a.md` containing `feature_slug: b`) where missing-link warnings and sync behavior are computed from conflicting identifiers instead of failing fast on an invalid issue record.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T16:50:37Z",
      "updated_at": "2026-05-03T16:50:37Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178435627",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178435627"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178435627"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178435627/reactions",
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
      "start_line": 182,
      "original_start_line": 170,
      "start_side": "RIGHT",
      "line": 197,
      "original_line": 173,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 173,
      "position": 197,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178464743",
      "pull_request_review_id": 4216595551,
      "id": 3178464743,
      "node_id": "PRRC_kwDOSNUxQM69c4Xn",
      "diff_hunk": "@@ -0,0 +1,258 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0031 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+import {\n+  isMissingGitHubIssueError,\n+  serializeIssueFrontmatterValue,\n+} from \"./lib/issue-frontmatter.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  let stderr = \"\";\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch (err) {\n+    const buf = (err as { stderr?: Buffer | string }).stderr;\n+    stderr = typeof buf === \"string\" ? buf : (buf?.toString() ?? \"\");\n+  }\n+  // gh exits non-zero for both \"issue not found\" and API/network failures.\n+  // Only treat genuine 404s as null; re-throw everything else so the caller\n+  // can abort rather than silently leaving metadata stale.\n+  if (isMissingGitHubIssueError(stderr)) {\n+    return null;\n+  }\n+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || \"unknown error\"}`);\n+}\n+\n+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {\n+  const map = new Map<number, GitHubIssue>();\n+  for (const n of numbers) {\n+    const issue = fetchGitHubIssue(n);\n+    if (issue) map.set(n, issue);\n+  }\n+  return map;\n+}\n+\n+function deriveRoadmapStatus(ghState: string, labels: string[]): string {\n+  if (labels.includes(\"shipped\") || labels.includes(\"released\")) return \"shipped\";\n+  if (labels.includes(\"in-review\") || labels.includes(\"review\")) return \"in-review\";\n+  if (labels.includes(\"in-progress\") || labels.includes(\"wip\")) return \"in-progress\";\n+  // CLOSED without a shipped/released label means won't-fix, duplicate, or not-planned —\n+  // map to \"cancelled\" so a closed-not-shipped issue doesn't become \"shipped\" on next sync.\n+  if (ghState === \"CLOSED\") return \"cancelled\";\n+  return \"planned\";\n+}\n+\n+function today(): string {\n+  return new Date().toISOString().slice(0, 10);\n+}\n+\n+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {\n+  let result = raw;\n+  for (const [key, value] of Object.entries(patches)) {\n+    const serialized = serializeIssueFrontmatterValue(value);\n+\n+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\\\s*).*$`, \"m\");\n+    if (linePattern.test(result)) {\n+      result = result.replace(linePattern, `$1${serialized}`);\n+    }\n+  }\n+  return result;\n+}\n+\n+function escapeRe(s: string): string {\n+  return s.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\n+}\n+\n+function rebuildDocument(fm: string, body: string): string {\n+  return `---\\n${fm}\\n---\\n${body}`;\n+}\n+\n+const results: { file: string; changes: string[]; skipped?: string }[] = [];\n+\n+const ghCheck = ghAvailable();\n+if (!ghCheck.ok) {\n+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);\n+  process.exit(1);\n+}\n+\n+const issueFiles = walkFiles(\"issues\", (f) => {\n+  const base = path.basename(f);\n+  return base.endsWith(\".md\") && base !== \"README.md\";\n+});\n+\n+// First pass: collect issue numbers referenced by local files.\n+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };\n+const fileMetas: FileMeta[] = [];\n+const issueNumbers: number[] = [];\n+\n+for (const filePath of issueFiles) {\n+  const rel = relativeToRoot(filePath);\n+  const text = readText(filePath);\n+  const parsed = extractFrontmatter(text);\n+  if (!parsed) {\n+    results.push({ file: rel, changes: [], skipped: \"no frontmatter\" });\n+    continue;\n+  }\n+  const data = parseSimpleYaml(parsed.raw);\n+  const issueNumber = typeof data[\"issue_number\"] === \"number\" ? data[\"issue_number\"] : null;\n+  fileMetas.push({ filePath, rel, parsed, data, issueNumber });\n+  if (issueNumber !== null && issueNumber > 0) issueNumbers.push(issueNumber);\n+}\n+\n+// Second pass: fetch exactly the issues referenced locally (no pagination limit).\n+let ghIssues: Map<number, GitHubIssue>;\n+try {\n+  ghIssues = fetchGitHubIssues(issueNumbers);\n+} catch (err) {\n+  console.error(`sync:issues: ${err instanceof Error ? err.message : err}`);\n+  process.exit(1);\n+}\n+\n+for (const { filePath, rel, parsed, data, issueNumber } of fileMetas) {\n+  if (issueNumber === null || issueNumber === 0) {\n+    results.push({ file: rel, changes: [], skipped: \"issue_number is null or 0 (not yet pushed to GitHub)\" });\n+    continue;\n+  }\n+\n+  const gh = ghIssues.get(issueNumber);\n+  if (!gh) {\n+    results.push({ file: rel, changes: [], skipped: `GitHub issue #${issueNumber} not found in repository` });\n+    continue;\n+  }\n+\n+  const labelNames = gh.labels.map((l) => l.name);\n+  const newRoadmapStatus = deriveRoadmapStatus(gh.state, labelNames);\n+  const newMilestone = gh.milestone?.title ?? null;\n+  const newAssignees = gh.assignees.map((a) => a.login);\n+\n+  const patches: Record<string, unknown> = {};\n+  const changes: string[] = [];\n+\n+  const currentStatus = data[\"roadmap_status\"] as string | undefined;\n+  if (currentStatus === \"cancelled\") {\n+    // preserve manual cancellation; sync cannot un-cancel a locally closed issue\n+  } else if (currentStatus !== newRoadmapStatus) {\n+    patches[\"roadmap_status\"] = newRoadmapStatus;\n+    changes.push(`roadmap_status: ${currentStatus} → ${newRoadmapStatus}`);\n+  }\n+\n+  const currentLabels = Array.isArray(data[\"labels\"]) ? (data[\"labels\"] as string[]) : [];\n+  if (JSON.stringify(currentLabels.sort()) !== JSON.stringify(labelNames.sort())) {",
      "path": "scripts/sync-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "dc803f68e785b7c1fb11007648c04c0ec9393c01",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Decode escaped label values before comparing drift**\n\nThe label drift check compares `currentLabels` directly against GitHub label names, but labels are written using `serializeIssueFrontmatterValue` with escaped quotes/backslashes and then read back via `parseSimpleYaml`, which does not unescape those sequences. For labels containing `\"` or `\\`, every sync run will see a false mismatch, rewrite `labels`, and churn `updated_at` indefinitely even when GitHub has not changed. This makes `sync:issues` non-idempotent for valid GitHub label names containing quote or backslash characters.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T17:05:49Z",
      "updated_at": "2026-05-03T17:05:49Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178464743",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178464743"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178464743"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178464743/reactions",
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
      "line": 203,
      "original_line": 203,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 203,
      "position": 203,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178505362",
      "pull_request_review_id": 4216626839,
      "id": 3178505362,
      "node_id": "PRRC_kwDOSNUxQM69dCSS",
      "diff_hunk": "@@ -0,0 +1,232 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0031 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+// \"specification\" is canonical (matches workflow-state-template.md and specorator.md §3.0).\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (isMissingRequiredValue(data[key])) {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);\n+      }\n+    }\n+\n+    // Type validation for required scalar keys\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      const value = data[key];\n+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {\n+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);\n+      }",
      "path": "scripts/check-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "85a0039024c8fa2261729209f2aa547eec235955",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Enforce ISO dates for issue timestamp fields**\n\n`check:issues` currently validates `created_at` and `updated_at` only as generic string scalars, so values like `created_at: someday` or `updated_at: 05/03/2026` pass even though the documented schema requires `YYYY-MM-DD`. This allows malformed issue metadata to pass the hard-fail gate and undermines date-based consistency in the local issue mirror.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T17:37:41Z",
      "updated_at": "2026-05-03T17:37:41Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178505362",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178505362"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178505362"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178505362/reactions",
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
      "start_line": 112,
      "original_start_line": 112,
      "start_side": "RIGHT",
      "line": 116,
      "original_line": 116,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 116,
      "position": 116,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178505363",
      "pull_request_review_id": 4216626839,
      "id": 3178505363,
      "node_id": "PRRC_kwDOSNUxQM69dCST",
      "diff_hunk": "@@ -0,0 +1,232 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0031 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+// \"specification\" is canonical (matches workflow-state-template.md and specorator.md §3.0).\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (isMissingRequiredValue(data[key])) {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);\n+      }\n+    }\n+\n+    // Type validation for required scalar keys\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      const value = data[key];\n+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {\n+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);\n+      }\n+    }\n+\n+    // Nullable key checks (must be present in the file, but null is allowed)\n+    for (const key of NULLABLE_FRONTMATTER_KEYS) {\n+      if (!(key in data)) {\n+        errors.push(`${rel}: missing frontmatter key \"${key}\" (may be null)`);\n+      }\n+    }\n+\n+    // Type validation for nullable keys\n+    const issueNum = data[\"issue_number\"];\n+    if (issueNum !== null && issueNum !== undefined && typeof issueNum !== \"number\") {\n+      errors.push(`${rel}: issue_number must be an integer or null, got ${JSON.stringify(issueNum)}`);\n+    }\n+    const labels = data[\"labels\"];\n+    if (labels !== null && labels !== undefined && !Array.isArray(labels)) {\n+      errors.push(`${rel}: labels must be an array or null, got ${JSON.stringify(labels)}`);\n+    }\n+    const assignees = data[\"assignees\"];\n+    if (assignees !== null && assignees !== undefined && !Array.isArray(assignees)) {\n+      errors.push(`${rel}: assignees must be an array or null, got ${JSON.stringify(assignees)}`);\n+    }\n+    const milestone = data[\"milestone\"];\n+    if (milestone !== null && milestone !== undefined && typeof milestone !== \"string\") {\n+      errors.push(`${rel}: milestone must be a string or null, got ${JSON.stringify(milestone)}`);\n+    }\n+    const githubUrl = data[\"github_url\"];\n+    if (githubUrl !== null && githubUrl !== undefined && typeof githubUrl !== \"string\") {\n+      errors.push(`${rel}: github_url must be a string or null, got ${JSON.stringify(githubUrl)}`);\n+    }\n+\n+    // Enum validation\n+    const rs = data[\"roadmap_status\"];\n+    if (rs !== undefined && rs !== null && !VALID_ROADMAP_STATUSES.has(rs as string)) {\n+      errors.push(\n+        `${rel}: invalid roadmap_status \"${rs}\" — must be one of: ${[...VALID_ROADMAP_STATUSES].join(\", \")}`,\n+      );\n+    }\n+\n+    const t = data[\"type\"];\n+    if (t !== undefined && t !== null && !VALID_TYPES.has(t as string)) {\n+      errors.push(\n+        `${rel}: invalid type \"${t}\" — must be one of: ${[...VALID_TYPES].join(\", \")}`,\n+      );\n+    }\n+\n+    const st = data[\"stage\"];\n+    if (st !== undefined && st !== null && !VALID_STAGES.has(st as string)) {\n+      errors.push(\n+        `${rel}: invalid stage \"${st}\" — must be one of: ${[...VALID_STAGES].join(\", \")}`,\n+      );\n+    }\n+\n+    const slug = data[\"feature_slug\"];\n+    if (slug && typeof slug === \"string\") {\n+      // Cross-validate: slug in frontmatter must match the slug in the filename (<number>-<slug>.md).\n+      const basename = path.basename(filePath, \".md\");\n+      const dashIndex = basename.indexOf(\"-\");\n+      const fileSlug = dashIndex >= 0 ? basename.slice(dashIndex + 1) : basename;\n+      if (slug !== fileSlug) {",
      "path": "scripts/check-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "85a0039024c8fa2261729209f2aa547eec235955",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Verify filename issue number matches frontmatter**\n\nThe checker validates only the slug portion of `issues/<number>-<slug>.md` and never verifies that the numeric filename prefix matches `issue_number`. A file like `issues/42-foo.md` with `issue_number: 99` will pass, but `sync:issues` uses frontmatter and will reconcile the wrong remote issue while humans read the filename as authoritative, creating silent identity drift.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-03T17:37:41Z",
      "updated_at": "2026-05-03T17:37:41Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178505363",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178505363"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178505363"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178505363/reactions",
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
      "start_line": 185,
      "original_start_line": 173,
      "start_side": "RIGHT",
      "line": 188,
      "original_line": 176,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 176,
      "position": 188,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514027",
      "pull_request_review_id": 4216634499,
      "id": 3178514027,
      "node_id": "PRRC_kwDOSNUxQM69dEZr",
      "diff_hunk": "@@ -0,0 +1,254 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0030 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+import {\n+  isMissingGitHubIssueError,\n+  serializeIssueFrontmatterValue,\n+} from \"./lib/issue-frontmatter.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  let stderr = \"\";\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch (err) {\n+    const buf = (err as { stderr?: Buffer | string }).stderr;\n+    stderr = typeof buf === \"string\" ? buf : (buf?.toString() ?? \"\");\n+  }\n+  // gh exits non-zero for both \"issue not found\" and API/network failures.\n+  // Only treat genuine 404s as null; re-throw everything else so the caller\n+  // can abort rather than silently leaving metadata stale.\n+  if (isMissingGitHubIssueError(stderr)) {\n+    return null;\n+  }\n+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || \"unknown error\"}`);\n+}\n+\n+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {\n+  const map = new Map<number, GitHubIssue>();\n+  for (const n of numbers) {\n+    const issue = fetchGitHubIssue(n);\n+    if (issue) map.set(n, issue);\n+  }\n+  return map;\n+}\n+\n+function deriveRoadmapStatus(ghState: string, labels: string[]): string {\n+  if (labels.includes(\"shipped\") || labels.includes(\"released\")) return \"shipped\";\n+  if (labels.includes(\"in-review\") || labels.includes(\"review\")) return \"in-review\";\n+  if (labels.includes(\"in-progress\") || labels.includes(\"wip\")) return \"in-progress\";\n+  // CLOSED without a shipped/released label means won't-fix, duplicate, or not-planned —\n+  // map to \"cancelled\" so a closed-not-shipped issue doesn't become \"shipped\" on next sync.\n+  if (ghState === \"CLOSED\") return \"cancelled\";\n+  return \"planned\";\n+}\n+\n+function today(): string {\n+  return new Date().toISOString().slice(0, 10);\n+}\n+\n+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {\n+  let result = raw;\n+  for (const [key, value] of Object.entries(patches)) {\n+    const serialized = serializeIssueFrontmatterValue(value);\n+\n+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\\\s*).*$`, \"m\");\n+    if (linePattern.test(result)) {\n+      result = result.replace(linePattern, `$1${serialized}`);\n+    }\n+  }\n+  return result;\n+}\n+\n+function escapeRe(s: string): string {\n+  return s.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\n+}\n+\n+function rebuildDocument(fm: string, body: string): string {\n+  return `---\\n${fm}\\n---\\n${body}`;\n+}\n+\n+const results: { file: string; changes: string[]; skipped?: string }[] = [];\n+\n+const ghCheck = ghAvailable();\n+if (!ghCheck.ok) {\n+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);\n+  process.exit(1);\n+}\n+\n+const issueFiles = walkFiles(\"issues\", (f) => {\n+  const base = path.basename(f);\n+  return base.endsWith(\".md\") && base !== \"README.md\";\n+});\n+\n+// First pass: collect issue numbers referenced by local files.\n+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };\n+const fileMetas: FileMeta[] = [];\n+const issueNumbers: number[] = [];\n+\n+for (const filePath of issueFiles) {\n+  const rel = relativeToRoot(filePath);\n+  const text = readText(filePath);\n+  const parsed = extractFrontmatter(text);\n+  if (!parsed) {\n+    results.push({ file: rel, changes: [], skipped: \"no frontmatter\" });\n+    continue;\n+  }\n+  const data = parseSimpleYaml(parsed.raw);\n+  const issueNumber = typeof data[\"issue_number\"] === \"number\" ? data[\"issue_number\"] : null;\n+  fileMetas.push({ filePath, rel, parsed, data, issueNumber });\n+  if (issueNumber) issueNumbers.push(issueNumber);\n+}\n+\n+// Second pass: fetch exactly the issues referenced locally (no pagination limit).\n+let ghIssues: Map<number, GitHubIssue>;\n+try {\n+  ghIssues = fetchGitHubIssues(issueNumbers);\n+} catch (err) {\n+  console.error(`sync:issues: ${err instanceof Error ? err.message : err}`);\n+  process.exit(1);\n+}\n+\n+for (const { filePath, rel, parsed, data, issueNumber } of fileMetas) {\n+  if (!issueNumber) {\n+    results.push({ file: rel, changes: [], skipped: \"issue_number is null (not yet pushed to GitHub)\" });",
      "path": "scripts/sync-issues.ts",
      "commit_id": "bf4d6e04a2ad837003a14376c6b7175755ec117f",
      "original_commit_id": "bf4d6e04a2ad837003a14376c6b7175755ec117f",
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
      "body": "Fixed in `00cf594`. `check:issues` now rejects `issue_number: 0` as invalid (must be a positive integer or null); sync skips it with an explicit message. Verified with `npm run verify`.",
      "created_at": "2026-05-03T17:44:56Z",
      "updated_at": "2026-05-03T17:44:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514027",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514027"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514027"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514027/reactions",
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
      "original_start_line": 175,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 176,
      "side": "RIGHT",
      "in_reply_to_id": 3178410937,
      "author_association": "OWNER",
      "original_position": 176,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514082",
      "pull_request_review_id": 4216634540,
      "id": 3178514082,
      "node_id": "PRRC_kwDOSNUxQM69dEai",
      "diff_hunk": "@@ -0,0 +1,258 @@\n+/**\n+ * Pull-only GitHub Issues sync.\n+ *\n+ * Reads all issues/<n>-<slug>.md files, fetches their current state from the\n+ * GitHub API via `gh issue list`, and updates the local frontmatter with:\n+ *   - roadmap_status (derived from GitHub state + labels)\n+ *   - labels, milestone, assignees\n+ *   - github_url\n+ *   - updated_at\n+ *\n+ * Does NOT create new local files for GitHub issues that have no local mirror.\n+ * Does NOT push changes to GitHub (pull-only per ADR-0031 §4).\n+ *\n+ * Requirements:\n+ *   - `gh` CLI installed and authenticated with read access to the repository.\n+ *   - Repository must be a GitHub-hosted remote.\n+ *\n+ * Usage:\n+ *   npm run sync:issues\n+ *   npm run sync:issues -- --dry-run   # print what would change, write nothing\n+ *   npm run sync:issues -- --json      # emit JSON summary\n+ */\n+\n+import { execSync } from \"node:child_process\";\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+  writeText,\n+} from \"./lib/repo.js\";\n+import {\n+  isMissingGitHubIssueError,\n+  serializeIssueFrontmatterValue,\n+} from \"./lib/issue-frontmatter.js\";\n+\n+const isDryRun = process.argv.includes(\"--dry-run\");\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+interface GitHubIssue {\n+  number: number;\n+  title: string;\n+  state: string;\n+  labels: { name: string }[];\n+  milestone: { title: string } | null;\n+  assignees: { login: string }[];\n+  url: string;\n+}\n+\n+function ghAvailable(): { ok: true } | { ok: false; reason: string } {\n+  try {\n+    execSync(\"gh --version\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` CLI not found\" };\n+  }\n+  try {\n+    execSync(\"gh auth status\", { stdio: \"ignore\" });\n+  } catch {\n+    return { ok: false, reason: \"`gh` is not authenticated — run `gh auth login`\" };\n+  }\n+  return { ok: true };\n+}\n+\n+function fetchGitHubIssue(number: number): GitHubIssue | null {\n+  let stderr = \"\";\n+  try {\n+    const raw = execSync(\n+      `gh issue view ${number} --json number,title,state,labels,milestone,assignees,url`,\n+      { encoding: \"utf8\", stdio: [\"pipe\", \"pipe\", \"pipe\"] },\n+    );\n+    return JSON.parse(raw) as GitHubIssue;\n+  } catch (err) {\n+    const buf = (err as { stderr?: Buffer | string }).stderr;\n+    stderr = typeof buf === \"string\" ? buf : (buf?.toString() ?? \"\");\n+  }\n+  // gh exits non-zero for both \"issue not found\" and API/network failures.\n+  // Only treat genuine 404s as null; re-throw everything else so the caller\n+  // can abort rather than silently leaving metadata stale.\n+  if (isMissingGitHubIssueError(stderr)) {\n+    return null;\n+  }\n+  throw new Error(`gh issue view ${number} failed: ${stderr.trim() || \"unknown error\"}`);\n+}\n+\n+function fetchGitHubIssues(numbers: number[]): Map<number, GitHubIssue> {\n+  const map = new Map<number, GitHubIssue>();\n+  for (const n of numbers) {\n+    const issue = fetchGitHubIssue(n);\n+    if (issue) map.set(n, issue);\n+  }\n+  return map;\n+}\n+\n+function deriveRoadmapStatus(ghState: string, labels: string[]): string {\n+  if (labels.includes(\"shipped\") || labels.includes(\"released\")) return \"shipped\";\n+  if (labels.includes(\"in-review\") || labels.includes(\"review\")) return \"in-review\";\n+  if (labels.includes(\"in-progress\") || labels.includes(\"wip\")) return \"in-progress\";\n+  // CLOSED without a shipped/released label means won't-fix, duplicate, or not-planned —\n+  // map to \"cancelled\" so a closed-not-shipped issue doesn't become \"shipped\" on next sync.\n+  if (ghState === \"CLOSED\") return \"cancelled\";\n+  return \"planned\";\n+}\n+\n+function today(): string {\n+  return new Date().toISOString().slice(0, 10);\n+}\n+\n+function patchFrontmatter(raw: string, patches: Record<string, unknown>): string {\n+  let result = raw;\n+  for (const [key, value] of Object.entries(patches)) {\n+    const serialized = serializeIssueFrontmatterValue(value);\n+\n+    const linePattern = new RegExp(`^(${escapeRe(key)}:\\\\s*).*$`, \"m\");\n+    if (linePattern.test(result)) {\n+      result = result.replace(linePattern, `$1${serialized}`);\n+    }\n+  }\n+  return result;\n+}\n+\n+function escapeRe(s: string): string {\n+  return s.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\n+}\n+\n+function rebuildDocument(fm: string, body: string): string {\n+  return `---\\n${fm}\\n---\\n${body}`;\n+}\n+\n+const results: { file: string; changes: string[]; skipped?: string }[] = [];\n+\n+const ghCheck = ghAvailable();\n+if (!ghCheck.ok) {\n+  console.error(`sync:issues: ${ghCheck.reason}. Aborting.`);\n+  process.exit(1);\n+}\n+\n+const issueFiles = walkFiles(\"issues\", (f) => {\n+  const base = path.basename(f);\n+  return base.endsWith(\".md\") && base !== \"README.md\";\n+});\n+\n+// First pass: collect issue numbers referenced by local files.\n+type FileMeta = { filePath: string; rel: string; parsed: NonNullable<ReturnType<typeof extractFrontmatter>>; data: ReturnType<typeof parseSimpleYaml>; issueNumber: number | null };\n+const fileMetas: FileMeta[] = [];\n+const issueNumbers: number[] = [];\n+\n+for (const filePath of issueFiles) {\n+  const rel = relativeToRoot(filePath);\n+  const text = readText(filePath);\n+  const parsed = extractFrontmatter(text);\n+  if (!parsed) {\n+    results.push({ file: rel, changes: [], skipped: \"no frontmatter\" });\n+    continue;\n+  }\n+  const data = parseSimpleYaml(parsed.raw);\n+  const issueNumber = typeof data[\"issue_number\"] === \"number\" ? data[\"issue_number\"] : null;\n+  fileMetas.push({ filePath, rel, parsed, data, issueNumber });\n+  if (issueNumber !== null && issueNumber > 0) issueNumbers.push(issueNumber);\n+}\n+\n+// Second pass: fetch exactly the issues referenced locally (no pagination limit).\n+let ghIssues: Map<number, GitHubIssue>;\n+try {\n+  ghIssues = fetchGitHubIssues(issueNumbers);\n+} catch (err) {\n+  console.error(`sync:issues: ${err instanceof Error ? err.message : err}`);\n+  process.exit(1);\n+}\n+\n+for (const { filePath, rel, parsed, data, issueNumber } of fileMetas) {\n+  if (issueNumber === null || issueNumber === 0) {\n+    results.push({ file: rel, changes: [], skipped: \"issue_number is null or 0 (not yet pushed to GitHub)\" });\n+    continue;\n+  }\n+\n+  const gh = ghIssues.get(issueNumber);\n+  if (!gh) {\n+    results.push({ file: rel, changes: [], skipped: `GitHub issue #${issueNumber} not found in repository` });\n+    continue;\n+  }\n+\n+  const labelNames = gh.labels.map((l) => l.name);\n+  const newRoadmapStatus = deriveRoadmapStatus(gh.state, labelNames);\n+  const newMilestone = gh.milestone?.title ?? null;\n+  const newAssignees = gh.assignees.map((a) => a.login);\n+\n+  const patches: Record<string, unknown> = {};\n+  const changes: string[] = [];\n+\n+  const currentStatus = data[\"roadmap_status\"] as string | undefined;\n+  if (currentStatus === \"cancelled\") {\n+    // preserve manual cancellation; sync cannot un-cancel a locally closed issue\n+  } else if (currentStatus !== newRoadmapStatus) {\n+    patches[\"roadmap_status\"] = newRoadmapStatus;\n+    changes.push(`roadmap_status: ${currentStatus} → ${newRoadmapStatus}`);\n+  }\n+\n+  const currentLabels = Array.isArray(data[\"labels\"]) ? (data[\"labels\"] as string[]) : [];\n+  if (JSON.stringify(currentLabels.sort()) !== JSON.stringify(labelNames.sort())) {",
      "path": "scripts/sync-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "dc803f68e785b7c1fb11007648c04c0ec9393c01",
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
      "body": "Fixed in `00cf594`. `parseYamlScalar` now unescapes `\\\\\"` → `\"` and `\\\\` → `\\` inside double-quoted strings, so labels with embedded quotes round-trip correctly through serialize→write→parse→compare without false drift. Added regression test in `repo.test.ts`. Verified with `npm run verify`.",
      "created_at": "2026-05-03T17:44:59Z",
      "updated_at": "2026-05-03T17:44:59Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514082",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514082"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514082"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514082/reactions",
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
      "line": 203,
      "original_line": 203,
      "side": "RIGHT",
      "in_reply_to_id": 3178464743,
      "author_association": "OWNER",
      "original_position": 203,
      "position": 203,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514217",
      "pull_request_review_id": 4216634654,
      "id": 3178514217,
      "node_id": "PRRC_kwDOSNUxQM69dEcp",
      "diff_hunk": "@@ -0,0 +1,232 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0031 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+// \"specification\" is canonical (matches workflow-state-template.md and specorator.md §3.0).\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (isMissingRequiredValue(data[key])) {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);\n+      }\n+    }\n+\n+    // Type validation for required scalar keys\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      const value = data[key];\n+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {\n+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);\n+      }",
      "path": "scripts/check-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "85a0039024c8fa2261729209f2aa547eec235955",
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
      "body": "Fixed in `00cf594`. `check:issues` now validates `created_at` and `updated_at` against `/^\\d{4}-\\d{2}-\\d{2}$/`; values like `05/03/2026` or `someday` hard-fail. Added regression test. Verified with `npm run verify`.",
      "created_at": "2026-05-03T17:45:06Z",
      "updated_at": "2026-05-03T17:45:06Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514217",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514217"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514217"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514217/reactions",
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
      "start_line": 112,
      "original_start_line": 112,
      "start_side": "RIGHT",
      "line": 116,
      "original_line": 116,
      "side": "RIGHT",
      "in_reply_to_id": 3178505362,
      "author_association": "OWNER",
      "original_position": 116,
      "position": 116,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514230",
      "pull_request_review_id": 4216634665,
      "id": 3178514230,
      "node_id": "PRRC_kwDOSNUxQM69dEc2",
      "diff_hunk": "@@ -0,0 +1,232 @@\n+/**\n+ * Drift check for the issues/ folder.\n+ *\n+ * Warns when a specs/<slug>/ directory has no linked issues/<n>-<slug>.md file.\n+ * Hard-fails (exit 1) on issue files with malformed or missing required frontmatter.\n+ *\n+ * This check is intentionally NOT included in `npm run verify` (see ADR-0031 §6).\n+ * Run it explicitly: `npm run check:issues`\n+ *\n+ * Flags:\n+ *   --json   Emit structured JSON instead of console output.\n+ */\n+\n+import fs from \"node:fs\";\n+import path from \"node:path\";\n+import {\n+  extractFrontmatter,\n+  parseSimpleYaml,\n+  readText,\n+  relativeToRoot,\n+  repoRoot,\n+  walkFiles,\n+} from \"./lib/repo.js\";\n+\n+const VALID_ROADMAP_STATUSES = new Set([\n+  \"planned\",\n+  \"in-progress\",\n+  \"in-review\",\n+  \"shipped\",\n+  \"cancelled\",\n+]);\n+const VALID_TYPES = new Set([\"feature\", \"bug\", \"chore\", \"docs\"]);\n+// \"specification\" is canonical (matches workflow-state-template.md and specorator.md §3.0).\n+const VALID_STAGES = new Set([\n+  \"idea\",\n+  \"research\",\n+  \"requirements\",\n+  \"design\",\n+  \"specification\",\n+  \"tasks\",\n+  \"implementation\",\n+  \"testing\",\n+  \"review\",\n+  \"release\",\n+  \"learning\",\n+  \"done\",\n+]);\n+\n+const REQUIRED_FRONTMATTER_KEYS = [\n+  \"title\",\n+  \"feature_slug\",\n+  \"type\",\n+  \"roadmap_status\",\n+  \"stage\",\n+  \"created_at\",\n+  \"updated_at\",\n+];\n+\n+// Keys that must be present in the file but are allowed to be null (e.g. before GitHub push).\n+const NULLABLE_FRONTMATTER_KEYS = [\n+  \"issue_number\",\n+  \"github_url\",\n+  \"labels\",\n+  \"milestone\",\n+  \"assignees\",\n+];\n+\n+const wantsJson = process.argv.includes(\"--json\");\n+\n+const warnings: string[] = [];\n+const errors: string[] = [];\n+\n+// 1. Collect spec slugs (exclude examples/)\n+const specsRoot = path.join(repoRoot, \"specs\");\n+const specSlugs: string[] = [];\n+if (fs.existsSync(specsRoot)) {\n+  for (const entry of fs.readdirSync(specsRoot, { withFileTypes: true })) {\n+    if (entry.isDirectory()) specSlugs.push(entry.name);\n+  }\n+}\n+\n+// 2. Collect issue files and validate frontmatter\n+const issuesBySrcSlug = new Map<string, string>(); // featureSlug → relPath\n+const issuesRoot = path.join(repoRoot, \"issues\");\n+\n+if (fs.existsSync(issuesRoot)) {\n+  const issueFiles = walkFiles(\"issues\", (f) => {\n+    const base = path.basename(f);\n+    return base.endsWith(\".md\") && base !== \"README.md\";\n+  });\n+\n+  for (const filePath of issueFiles) {\n+    const rel = relativeToRoot(filePath);\n+    const text = readText(filePath);\n+    const fm = extractFrontmatter(text);\n+\n+    if (!fm) {\n+      errors.push(`${rel}: missing YAML frontmatter`);\n+      continue;\n+    }\n+\n+    const data = parseSimpleYaml(fm.raw);\n+\n+    // Required key checks (must exist and have a non-null, non-empty value)\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      if (isMissingRequiredValue(data[key])) {\n+        errors.push(`${rel}: missing required frontmatter key \"${key}\"`);\n+      }\n+    }\n+\n+    // Type validation for required scalar keys\n+    for (const key of REQUIRED_FRONTMATTER_KEYS) {\n+      const value = data[key];\n+      if (!isMissingRequiredValue(value) && !isRequiredScalarValue(value)) {\n+        errors.push(`${rel}: ${key} must be a string scalar, got ${JSON.stringify(value)}`);\n+      }\n+    }\n+\n+    // Nullable key checks (must be present in the file, but null is allowed)\n+    for (const key of NULLABLE_FRONTMATTER_KEYS) {\n+      if (!(key in data)) {\n+        errors.push(`${rel}: missing frontmatter key \"${key}\" (may be null)`);\n+      }\n+    }\n+\n+    // Type validation for nullable keys\n+    const issueNum = data[\"issue_number\"];\n+    if (issueNum !== null && issueNum !== undefined && typeof issueNum !== \"number\") {\n+      errors.push(`${rel}: issue_number must be an integer or null, got ${JSON.stringify(issueNum)}`);\n+    }\n+    const labels = data[\"labels\"];\n+    if (labels !== null && labels !== undefined && !Array.isArray(labels)) {\n+      errors.push(`${rel}: labels must be an array or null, got ${JSON.stringify(labels)}`);\n+    }\n+    const assignees = data[\"assignees\"];\n+    if (assignees !== null && assignees !== undefined && !Array.isArray(assignees)) {\n+      errors.push(`${rel}: assignees must be an array or null, got ${JSON.stringify(assignees)}`);\n+    }\n+    const milestone = data[\"milestone\"];\n+    if (milestone !== null && milestone !== undefined && typeof milestone !== \"string\") {\n+      errors.push(`${rel}: milestone must be a string or null, got ${JSON.stringify(milestone)}`);\n+    }\n+    const githubUrl = data[\"github_url\"];\n+    if (githubUrl !== null && githubUrl !== undefined && typeof githubUrl !== \"string\") {\n+      errors.push(`${rel}: github_url must be a string or null, got ${JSON.stringify(githubUrl)}`);\n+    }\n+\n+    // Enum validation\n+    const rs = data[\"roadmap_status\"];\n+    if (rs !== undefined && rs !== null && !VALID_ROADMAP_STATUSES.has(rs as string)) {\n+      errors.push(\n+        `${rel}: invalid roadmap_status \"${rs}\" — must be one of: ${[...VALID_ROADMAP_STATUSES].join(\", \")}`,\n+      );\n+    }\n+\n+    const t = data[\"type\"];\n+    if (t !== undefined && t !== null && !VALID_TYPES.has(t as string)) {\n+      errors.push(\n+        `${rel}: invalid type \"${t}\" — must be one of: ${[...VALID_TYPES].join(\", \")}`,\n+      );\n+    }\n+\n+    const st = data[\"stage\"];\n+    if (st !== undefined && st !== null && !VALID_STAGES.has(st as string)) {\n+      errors.push(\n+        `${rel}: invalid stage \"${st}\" — must be one of: ${[...VALID_STAGES].join(\", \")}`,\n+      );\n+    }\n+\n+    const slug = data[\"feature_slug\"];\n+    if (slug && typeof slug === \"string\") {\n+      // Cross-validate: slug in frontmatter must match the slug in the filename (<number>-<slug>.md).\n+      const basename = path.basename(filePath, \".md\");\n+      const dashIndex = basename.indexOf(\"-\");\n+      const fileSlug = dashIndex >= 0 ? basename.slice(dashIndex + 1) : basename;\n+      if (slug !== fileSlug) {",
      "path": "scripts/check-issues.ts",
      "commit_id": "00cf5946b64f4a30882c7b6001e7f2a02853de8b",
      "original_commit_id": "85a0039024c8fa2261729209f2aa547eec235955",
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
      "body": "Fixed in `00cf594`. `check:issues` now extracts the numeric prefix from `<number>-<slug>.md` and hard-fails when it does not match the `issue_number` frontmatter field. Added regression test. Verified with `npm run verify`.",
      "created_at": "2026-05-03T17:45:07Z",
      "updated_at": "2026-05-03T17:45:07Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514230",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514230"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/259#discussion_r3178514230"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/259"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3178514230/reactions",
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
      "start_line": 185,
      "original_start_line": 173,
      "start_side": "RIGHT",
      "line": 188,
      "original_line": 176,
      "side": "RIGHT",
      "in_reply_to_id": 3178505363,
      "author_association": "OWNER",
      "original_position": 176,
      "position": 188,
      "subject_type": "line"
    }
  ]
}
```

</details>
