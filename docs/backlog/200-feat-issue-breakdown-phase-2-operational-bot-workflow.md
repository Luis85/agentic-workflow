---
number: 200
kind: pull-request
type: pull-request
type_locked: false
title: "feat(issue-breakdown): Phase 2 — operational bot + workflow trigger"
aliases:
  - "feat(issue-breakdown): Phase 2 — operational bot + workflow trigger"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/200
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T12:05:47Z
updated_at: 2026-05-02T12:16:08Z
closed_at: 2026-05-02T12:16:06Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T12:16:06Z
merge_commit_sha: 5835800f003b4ab2867aafb984ad7c6422038e2b
base_ref: main
head_ref: feat/issue-breakdown-phase-2-bot
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 4
additions: 347
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(issue-breakdown): Phase 2 — operational bot + workflow trigger

Source: https://github.com/Luis85/agentic-workflow/pull/200

## Body

## Summary

Phase 2 of the issue-breakdown track (issue #183). Ships the headless variant of `/issue:breakdown` so the `breakdown-me` label fires the bot end-to-end once an adopter wires a Claude Code runner.

- `agents/operational/issue-breakdown-bot/PROMPT.md` — stand-alone source-of-truth prompt. No transclusion of Phase 1 surfaces; sync with the interactive conductor and specialist agent flows through the shared design spec at `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` (per the file-level boundary required by the design and ADR-0022).
- `agents/operational/issue-breakdown-bot/README.md` — operator setup checklist, label semantics, trigger contract, refusal vs success outputs.
- `.github/workflows/issue-breakdown-bot.yml` — `on: issues.labeled` filtered to `breakdown-me`, per-issue concurrency group (`cancel-in-progress: false` so queued runs wait rather than race the parent-issue body edit), narrow `contents: write` / `issues: write` / `pull-requests: write` job permissions, SHA-pinned `actions/checkout` (matches the `verify.yml` pin so `actions-bump-bot` keeps both in lockstep). The model-invocation step is intentionally a placeholder so adopters wire their preferred Claude Code action without the template baking in a specific provider; until wired, the workflow posts a one-time comment to the issue explaining the gap.
- `tools/automation-registry.yml` — registers the new `operational-agent:issue-breakdown-bot` and `workflow:issue-breakdown-bot` entries (alphabetical insertion).

Phase 1 (#184) merged at `a8c7b3e` shipped the conductor, agent, slash command, ADR-0022, methodology doc, templates, and cross-references; Phase 2 is the deferred bot follow-up named in the design spec and in the issue body's Phase 2 scope.

## Notes for reviewers

- **Stand-alone prompt.** `PROMPT.md` does not `Read` or import any Phase 1 file. The behaviour-difference list at the top of the prompt encodes how the headless variant diverges from the interactive conductor (auto-resume on idempotency match, refuse on ambiguity, no `AskUserQuestion`, etc.). Drift between the two is caught by them sharing the same design spec — not by sharing source.
- **Workflow placeholder.** The `Notify operator (placeholder ...)` step exists so the workflow is a real, lintable, runnable contract today (passes `actionlint`, `zizmor`, `pr-title.yml`) without the template choosing a specific Claude Code action. Adopters replace that one step. The README's "Setup checklist" walks through it.
- **Concurrency.** `concurrency.group: issue-breakdown-${{ github.event.issue.number }}` keys per issue; `cancel-in-progress: false` is load-bearing because `gh issue edit --body` is last-write-wins and not safe to interrupt mid-write.
- **Permissions.** Narrowed at the job level (`contents: write` for `feat/*` + `chore/*` branch pushes; `issues: write` for comment / edit body / remove label; `pull-requests: write` for `gh pr create`). Top-level remains `contents: read` so the placeholder doesn't accidentally inherit broader rights if the job key is renamed.
- **`fetch-depth: 0`** on checkout so the bot can resolve `<integration-branch>` via `git symbolic-ref refs/remotes/origin/HEAD` and cut feature branches off it — same Shape A / Shape B detection the interactive agent uses.

## Spec / design

- Design spec: `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` § "Phase 2 — operational bot".
- ADR: `docs/adr/0022-add-issue-breakdown-track.md`.
- Methodology: `docs/issue-breakdown-track.md`.
- Tracking issue: #183.

## Test plan

- [x] `npm run verify` green locally (test:scripts, check:automation-registry, check:agents, check:links, check:adr-index, check:commands, check:script-docs, check:workflow-docs, check:product-page, check:sites-tokens-mirror, check:frontmatter, check:obsidian, check:obsidian-assets, check:specs, check:roadmaps, check:traceability, check:token-budget all pass).
- [ ] CI: `actionlint`, `zizmor`, `pr-title`, `verify`, `gitleaks`, `typos` green on this PR.
- [ ] Reviewer-driven: confirm the workflow appears in the GitHub Actions tab after merge; apply the `breakdown-me` label to a test issue and observe the placeholder comment fires (or, if a Claude Code runner has been wired in the meantime, observe slice PRs).
- [ ] After merge, update issue #183's Phase 2 checkboxes.

Refs #183.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25093546604,
    "node_id": "HRDE_lADOSNUxQM8AAAABBGdJYs8AAAAF17EibA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093546604",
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
    "created_at": "2026-05-02T12:16:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
      "id": 4368845154,
      "node_id": "PR_kwDOSNUxQM7Xouwf",
      "number": 200,
      "title": "feat(issue-breakdown): Phase 2 — operational bot + workflow trigger",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-02T12:05:47Z",
      "updated_at": "2026-05-02T12:16:08Z",
      "closed_at": "2026-05-02T12:16:06Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/200.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/200.patch",
        "merged_at": "2026-05-02T12:16:06Z"
      },
      "body": "## Summary\n\nPhase 2 of the issue-breakdown track (issue #183). Ships the headless variant of `/issue:breakdown` so the `breakdown-me` label fires the bot end-to-end once an adopter wires a Claude Code runner.\n\n- `agents/operational/issue-breakdown-bot/PROMPT.md` — stand-alone source-of-truth prompt. No transclusion of Phase 1 surfaces; sync with the interactive conductor and specialist agent flows through the shared design spec at `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` (per the file-level boundary required by the design and ADR-0022).\n- `agents/operational/issue-breakdown-bot/README.md` — operator setup checklist, label semantics, trigger contract, refusal vs success outputs.\n- `.github/workflows/issue-breakdown-bot.yml` — `on: issues.labeled` filtered to `breakdown-me`, per-issue concurrency group (`cancel-in-progress: false` so queued runs wait rather than race the parent-issue body edit), narrow `contents: write` / `issues: write` / `pull-requests: write` job permissions, SHA-pinned `actions/checkout` (matches the `verify.yml` pin so `actions-bump-bot` keeps both in lockstep). The model-invocation step is intentionally a placeholder so adopters wire their preferred Claude Code action without the template baking in a specific provider; until wired, the workflow posts a one-time comment to the issue explaining the gap.\n- `tools/automation-registry.yml` — registers the new `operational-agent:issue-breakdown-bot` and `workflow:issue-breakdown-bot` entries (alphabetical insertion).\n\nPhase 1 (#184) merged at `a8c7b3e` shipped the conductor, agent, slash command, ADR-0022, methodology doc, templates, and cross-references; Phase 2 is the deferred bot follow-up named in the design spec and in the issue body's Phase 2 scope.\n\n## Notes for reviewers\n\n- **Stand-alone prompt.** `PROMPT.md` does not `Read` or import any Phase 1 file. The behaviour-difference list at the top of the prompt encodes how the headless variant diverges from the interactive conductor (auto-resume on idempotency match, refuse on ambiguity, no `AskUserQuestion`, etc.). Drift between the two is caught by them sharing the same design spec — not by sharing source.\n- **Workflow placeholder.** The `Notify operator (placeholder ...)` step exists so the workflow is a real, lintable, runnable contract today (passes `actionlint`, `zizmor`, `pr-title.yml`) without the template choosing a specific Claude Code action. Adopters replace that one step. The README's \"Setup checklist\" walks through it.\n- **Concurrency.** `concurrency.group: issue-breakdown-${{ github.event.issue.number }}` keys per issue; `cancel-in-progress: false` is load-bearing because `gh issue edit --body` is last-write-wins and not safe to interrupt mid-write.\n- **Permissions.** Narrowed at the job level (`contents: write` for `feat/*` + `chore/*` branch pushes; `issues: write` for comment / edit body / remove label; `pull-requests: write` for `gh pr create`). Top-level remains `contents: read` so the placeholder doesn't accidentally inherit broader rights if the job key is renamed.\n- **`fetch-depth: 0`** on checkout so the bot can resolve `<integration-branch>` via `git symbolic-ref refs/remotes/origin/HEAD` and cut feature branches off it — same Shape A / Shape B detection the interactive agent uses.\n\n## Spec / design\n\n- Design spec: `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` § \"Phase 2 — operational bot\".\n- ADR: `docs/adr/0022-add-issue-breakdown-track.md`.\n- Methodology: `docs/issue-breakdown-track.md`.\n- Tracking issue: #183.\n\n## Test plan\n\n- [x] `npm run verify` green locally (test:scripts, check:automation-registry, check:agents, check:links, check:adr-index, check:commands, check:script-docs, check:workflow-docs, check:product-page, check:sites-tokens-mirror, check:frontmatter, check:obsidian, check:obsidian-assets, check:specs, check:roadmaps, check:traceability, check:token-budget all pass).\n- [ ] CI: `actionlint`, `zizmor`, `pr-title`, `verify`, `gitleaks`, `typos` green on this PR.\n- [ ] Reviewer-driven: confirm the workflow appears in the GitHub Actions tab after merge; apply the `breakdown-me` label to a test issue and observe the placeholder comment fires (or, if a Claude Code runner has been wired in the meantime, observe slice PRs).\n- [ ] After merge, update issue #183's Phase 2 checkboxes.\n\nRefs #183.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093546398,
    "node_id": "CE_lADOSNUxQM8AAAABBGdJYs8AAAAF17Ehng",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093546398",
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
    "created_at": "2026-05-02T12:16:06Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
      "id": 4368845154,
      "node_id": "PR_kwDOSNUxQM7Xouwf",
      "number": 200,
      "title": "feat(issue-breakdown): Phase 2 — operational bot + workflow trigger",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-02T12:05:47Z",
      "updated_at": "2026-05-02T12:16:08Z",
      "closed_at": "2026-05-02T12:16:06Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/200.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/200.patch",
        "merged_at": "2026-05-02T12:16:06Z"
      },
      "body": "## Summary\n\nPhase 2 of the issue-breakdown track (issue #183). Ships the headless variant of `/issue:breakdown` so the `breakdown-me` label fires the bot end-to-end once an adopter wires a Claude Code runner.\n\n- `agents/operational/issue-breakdown-bot/PROMPT.md` — stand-alone source-of-truth prompt. No transclusion of Phase 1 surfaces; sync with the interactive conductor and specialist agent flows through the shared design spec at `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` (per the file-level boundary required by the design and ADR-0022).\n- `agents/operational/issue-breakdown-bot/README.md` — operator setup checklist, label semantics, trigger contract, refusal vs success outputs.\n- `.github/workflows/issue-breakdown-bot.yml` — `on: issues.labeled` filtered to `breakdown-me`, per-issue concurrency group (`cancel-in-progress: false` so queued runs wait rather than race the parent-issue body edit), narrow `contents: write` / `issues: write` / `pull-requests: write` job permissions, SHA-pinned `actions/checkout` (matches the `verify.yml` pin so `actions-bump-bot` keeps both in lockstep). The model-invocation step is intentionally a placeholder so adopters wire their preferred Claude Code action without the template baking in a specific provider; until wired, the workflow posts a one-time comment to the issue explaining the gap.\n- `tools/automation-registry.yml` — registers the new `operational-agent:issue-breakdown-bot` and `workflow:issue-breakdown-bot` entries (alphabetical insertion).\n\nPhase 1 (#184) merged at `a8c7b3e` shipped the conductor, agent, slash command, ADR-0022, methodology doc, templates, and cross-references; Phase 2 is the deferred bot follow-up named in the design spec and in the issue body's Phase 2 scope.\n\n## Notes for reviewers\n\n- **Stand-alone prompt.** `PROMPT.md` does not `Read` or import any Phase 1 file. The behaviour-difference list at the top of the prompt encodes how the headless variant diverges from the interactive conductor (auto-resume on idempotency match, refuse on ambiguity, no `AskUserQuestion`, etc.). Drift between the two is caught by them sharing the same design spec — not by sharing source.\n- **Workflow placeholder.** The `Notify operator (placeholder ...)` step exists so the workflow is a real, lintable, runnable contract today (passes `actionlint`, `zizmor`, `pr-title.yml`) without the template choosing a specific Claude Code action. Adopters replace that one step. The README's \"Setup checklist\" walks through it.\n- **Concurrency.** `concurrency.group: issue-breakdown-${{ github.event.issue.number }}` keys per issue; `cancel-in-progress: false` is load-bearing because `gh issue edit --body` is last-write-wins and not safe to interrupt mid-write.\n- **Permissions.** Narrowed at the job level (`contents: write` for `feat/*` + `chore/*` branch pushes; `issues: write` for comment / edit body / remove label; `pull-requests: write` for `gh pr create`). Top-level remains `contents: read` so the placeholder doesn't accidentally inherit broader rights if the job key is renamed.\n- **`fetch-depth: 0`** on checkout so the bot can resolve `<integration-branch>` via `git symbolic-ref refs/remotes/origin/HEAD` and cut feature branches off it — same Shape A / Shape B detection the interactive agent uses.\n\n## Spec / design\n\n- Design spec: `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` § \"Phase 2 — operational bot\".\n- ADR: `docs/adr/0022-add-issue-breakdown-track.md`.\n- Methodology: `docs/issue-breakdown-track.md`.\n- Tracking issue: #183.\n\n## Test plan\n\n- [x] `npm run verify` green locally (test:scripts, check:automation-registry, check:agents, check:links, check:adr-index, check:commands, check:script-docs, check:workflow-docs, check:product-page, check:sites-tokens-mirror, check:frontmatter, check:obsidian, check:obsidian-assets, check:specs, check:roadmaps, check:traceability, check:token-budget all pass).\n- [ ] CI: `actionlint`, `zizmor`, `pr-title`, `verify`, `gitleaks`, `typos` green on this PR.\n- [ ] Reviewer-driven: confirm the workflow appears in the GitHub Actions tab after merge; apply the `breakdown-me` label to a test issue and observe the placeholder comment fires (or, if a Claude Code runner has been wired in the meantime, observe slice PRs).\n- [ ] After merge, update issue #183's Phase 2 checkboxes.\n\nRefs #183.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093546386,
    "node_id": "ME_lADOSNUxQM8AAAABBGdJYs8AAAAF17Ehkg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093546386",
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
    "commit_id": "5835800f003b4ab2867aafb984ad7c6422038e2b",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5835800f003b4ab2867aafb984ad7c6422038e2b",
    "created_at": "2026-05-02T12:16:06Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
      "id": 4368845154,
      "node_id": "PR_kwDOSNUxQM7Xouwf",
      "number": 200,
      "title": "feat(issue-breakdown): Phase 2 — operational bot + workflow trigger",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-02T12:05:47Z",
      "updated_at": "2026-05-02T12:16:08Z",
      "closed_at": "2026-05-02T12:16:06Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/200.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/200.patch",
        "merged_at": "2026-05-02T12:16:06Z"
      },
      "body": "## Summary\n\nPhase 2 of the issue-breakdown track (issue #183). Ships the headless variant of `/issue:breakdown` so the `breakdown-me` label fires the bot end-to-end once an adopter wires a Claude Code runner.\n\n- `agents/operational/issue-breakdown-bot/PROMPT.md` — stand-alone source-of-truth prompt. No transclusion of Phase 1 surfaces; sync with the interactive conductor and specialist agent flows through the shared design spec at `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` (per the file-level boundary required by the design and ADR-0022).\n- `agents/operational/issue-breakdown-bot/README.md` — operator setup checklist, label semantics, trigger contract, refusal vs success outputs.\n- `.github/workflows/issue-breakdown-bot.yml` — `on: issues.labeled` filtered to `breakdown-me`, per-issue concurrency group (`cancel-in-progress: false` so queued runs wait rather than race the parent-issue body edit), narrow `contents: write` / `issues: write` / `pull-requests: write` job permissions, SHA-pinned `actions/checkout` (matches the `verify.yml` pin so `actions-bump-bot` keeps both in lockstep). The model-invocation step is intentionally a placeholder so adopters wire their preferred Claude Code action without the template baking in a specific provider; until wired, the workflow posts a one-time comment to the issue explaining the gap.\n- `tools/automation-registry.yml` — registers the new `operational-agent:issue-breakdown-bot` and `workflow:issue-breakdown-bot` entries (alphabetical insertion).\n\nPhase 1 (#184) merged at `a8c7b3e` shipped the conductor, agent, slash command, ADR-0022, methodology doc, templates, and cross-references; Phase 2 is the deferred bot follow-up named in the design spec and in the issue body's Phase 2 scope.\n\n## Notes for reviewers\n\n- **Stand-alone prompt.** `PROMPT.md` does not `Read` or import any Phase 1 file. The behaviour-difference list at the top of the prompt encodes how the headless variant diverges from the interactive conductor (auto-resume on idempotency match, refuse on ambiguity, no `AskUserQuestion`, etc.). Drift between the two is caught by them sharing the same design spec — not by sharing source.\n- **Workflow placeholder.** The `Notify operator (placeholder ...)` step exists so the workflow is a real, lintable, runnable contract today (passes `actionlint`, `zizmor`, `pr-title.yml`) without the template choosing a specific Claude Code action. Adopters replace that one step. The README's \"Setup checklist\" walks through it.\n- **Concurrency.** `concurrency.group: issue-breakdown-${{ github.event.issue.number }}` keys per issue; `cancel-in-progress: false` is load-bearing because `gh issue edit --body` is last-write-wins and not safe to interrupt mid-write.\n- **Permissions.** Narrowed at the job level (`contents: write` for `feat/*` + `chore/*` branch pushes; `issues: write` for comment / edit body / remove label; `pull-requests: write` for `gh pr create`). Top-level remains `contents: read` so the placeholder doesn't accidentally inherit broader rights if the job key is renamed.\n- **`fetch-depth: 0`** on checkout so the bot can resolve `<integration-branch>` via `git symbolic-ref refs/remotes/origin/HEAD` and cut feature branches off it — same Shape A / Shape B detection the interactive agent uses.\n\n## Spec / design\n\n- Design spec: `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` § \"Phase 2 — operational bot\".\n- ADR: `docs/adr/0022-add-issue-breakdown-track.md`.\n- Methodology: `docs/issue-breakdown-track.md`.\n- Tracking issue: #183.\n\n## Test plan\n\n- [x] `npm run verify` green locally (test:scripts, check:automation-registry, check:agents, check:links, check:adr-index, check:commands, check:script-docs, check:workflow-docs, check:product-page, check:sites-tokens-mirror, check:frontmatter, check:obsidian, check:obsidian-assets, check:specs, check:roadmaps, check:traceability, check:token-budget all pass).\n- [ ] CI: `actionlint`, `zizmor`, `pr-title`, `verify`, `gitleaks`, `typos` green on this PR.\n- [ ] Reviewer-driven: confirm the workflow appears in the GitHub Actions tab after merge; apply the `breakdown-me` label to a test issue and observe the placeholder comment fires (or, if a Claude Code runner has been wired in the meantime, observe slice PRs).\n- [ ] After merge, update issue #183's Phase 2 checkboxes.\n\nRefs #183.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews
_No reviews._

## Review Comments
_No review comments._

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200",
    "id": 3617778719,
    "node_id": "PR_kwDOSNUxQM7Xouwf",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/200.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/200.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200",
    "number": 200,
    "state": "closed",
    "locked": false,
    "title": "feat(issue-breakdown): Phase 2 — operational bot + workflow trigger",
    "user": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "body": "## Summary\n\nPhase 2 of the issue-breakdown track (issue #183). Ships the headless variant of `/issue:breakdown` so the `breakdown-me` label fires the bot end-to-end once an adopter wires a Claude Code runner.\n\n- `agents/operational/issue-breakdown-bot/PROMPT.md` — stand-alone source-of-truth prompt. No transclusion of Phase 1 surfaces; sync with the interactive conductor and specialist agent flows through the shared design spec at `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` (per the file-level boundary required by the design and ADR-0022).\n- `agents/operational/issue-breakdown-bot/README.md` — operator setup checklist, label semantics, trigger contract, refusal vs success outputs.\n- `.github/workflows/issue-breakdown-bot.yml` — `on: issues.labeled` filtered to `breakdown-me`, per-issue concurrency group (`cancel-in-progress: false` so queued runs wait rather than race the parent-issue body edit), narrow `contents: write` / `issues: write` / `pull-requests: write` job permissions, SHA-pinned `actions/checkout` (matches the `verify.yml` pin so `actions-bump-bot` keeps both in lockstep). The model-invocation step is intentionally a placeholder so adopters wire their preferred Claude Code action without the template baking in a specific provider; until wired, the workflow posts a one-time comment to the issue explaining the gap.\n- `tools/automation-registry.yml` — registers the new `operational-agent:issue-breakdown-bot` and `workflow:issue-breakdown-bot` entries (alphabetical insertion).\n\nPhase 1 (#184) merged at `a8c7b3e` shipped the conductor, agent, slash command, ADR-0022, methodology doc, templates, and cross-references; Phase 2 is the deferred bot follow-up named in the design spec and in the issue body's Phase 2 scope.\n\n## Notes for reviewers\n\n- **Stand-alone prompt.** `PROMPT.md` does not `Read` or import any Phase 1 file. The behaviour-difference list at the top of the prompt encodes how the headless variant diverges from the interactive conductor (auto-resume on idempotency match, refuse on ambiguity, no `AskUserQuestion`, etc.). Drift between the two is caught by them sharing the same design spec — not by sharing source.\n- **Workflow placeholder.** The `Notify operator (placeholder ...)` step exists so the workflow is a real, lintable, runnable contract today (passes `actionlint`, `zizmor`, `pr-title.yml`) without the template choosing a specific Claude Code action. Adopters replace that one step. The README's \"Setup checklist\" walks through it.\n- **Concurrency.** `concurrency.group: issue-breakdown-${{ github.event.issue.number }}` keys per issue; `cancel-in-progress: false` is load-bearing because `gh issue edit --body` is last-write-wins and not safe to interrupt mid-write.\n- **Permissions.** Narrowed at the job level (`contents: write` for `feat/*` + `chore/*` branch pushes; `issues: write` for comment / edit body / remove label; `pull-requests: write` for `gh pr create`). Top-level remains `contents: read` so the placeholder doesn't accidentally inherit broader rights if the job key is renamed.\n- **`fetch-depth: 0`** on checkout so the bot can resolve `<integration-branch>` via `git symbolic-ref refs/remotes/origin/HEAD` and cut feature branches off it — same Shape A / Shape B detection the interactive agent uses.\n\n## Spec / design\n\n- Design spec: `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` § \"Phase 2 — operational bot\".\n- ADR: `docs/adr/0022-add-issue-breakdown-track.md`.\n- Methodology: `docs/issue-breakdown-track.md`.\n- Tracking issue: #183.\n\n## Test plan\n\n- [x] `npm run verify` green locally (test:scripts, check:automation-registry, check:agents, check:links, check:adr-index, check:commands, check:script-docs, check:workflow-docs, check:product-page, check:sites-tokens-mirror, check:frontmatter, check:obsidian, check:obsidian-assets, check:specs, check:roadmaps, check:traceability, check:token-budget all pass).\n- [ ] CI: `actionlint`, `zizmor`, `pr-title`, `verify`, `gitleaks`, `typos` green on this PR.\n- [ ] Reviewer-driven: confirm the workflow appears in the GitHub Actions tab after merge; apply the `breakdown-me` label to a test issue and observe the placeholder comment fires (or, if a Claude Code runner has been wired in the meantime, observe slice PRs).\n- [ ] After merge, update issue #183's Phase 2 checkboxes.\n\nRefs #183.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-02T12:05:47Z",
    "updated_at": "2026-05-02T12:16:08Z",
    "closed_at": "2026-05-02T12:16:06Z",
    "merged_at": "2026-05-02T12:16:06Z",
    "merge_commit_sha": "5835800f003b4ab2867aafb984ad7c6422038e2b",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/2bf7a59b49913b5665b48b40210aaf323dfd1008",
    "head": {
      "label": "Luis85:feat/issue-breakdown-phase-2-bot",
      "ref": "feat/issue-breakdown-phase-2-bot",
      "sha": "2bf7a59b49913b5665b48b40210aaf323dfd1008",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "sha": "a8c7b3e2fff6e67a39a67abc5c119780139ac01f",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/200"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/2bf7a59b49913b5665b48b40210aaf323dfd1008"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 1,
    "changed_files": 4,
    "additions": 347,
    "deletions": 0
  },
  "comments": [],
  "events": [
    {
      "id": 25093546604,
      "node_id": "HRDE_lADOSNUxQM8AAAABBGdJYs8AAAAF17EibA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093546604",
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
      "created_at": "2026-05-02T12:16:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
        "id": 4368845154,
        "node_id": "PR_kwDOSNUxQM7Xouwf",
        "number": 200,
        "title": "feat(issue-breakdown): Phase 2 — operational bot + workflow trigger",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-02T12:05:47Z",
        "updated_at": "2026-05-02T12:16:08Z",
        "closed_at": "2026-05-02T12:16:06Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/200.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/200.patch",
          "merged_at": "2026-05-02T12:16:06Z"
        },
        "body": "## Summary\n\nPhase 2 of the issue-breakdown track (issue #183). Ships the headless variant of `/issue:breakdown` so the `breakdown-me` label fires the bot end-to-end once an adopter wires a Claude Code runner.\n\n- `agents/operational/issue-breakdown-bot/PROMPT.md` — stand-alone source-of-truth prompt. No transclusion of Phase 1 surfaces; sync with the interactive conductor and specialist agent flows through the shared design spec at `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` (per the file-level boundary required by the design and ADR-0022).\n- `agents/operational/issue-breakdown-bot/README.md` — operator setup checklist, label semantics, trigger contract, refusal vs success outputs.\n- `.github/workflows/issue-breakdown-bot.yml` — `on: issues.labeled` filtered to `breakdown-me`, per-issue concurrency group (`cancel-in-progress: false` so queued runs wait rather than race the parent-issue body edit), narrow `contents: write` / `issues: write` / `pull-requests: write` job permissions, SHA-pinned `actions/checkout` (matches the `verify.yml` pin so `actions-bump-bot` keeps both in lockstep). The model-invocation step is intentionally a placeholder so adopters wire their preferred Claude Code action without the template baking in a specific provider; until wired, the workflow posts a one-time comment to the issue explaining the gap.\n- `tools/automation-registry.yml` — registers the new `operational-agent:issue-breakdown-bot` and `workflow:issue-breakdown-bot` entries (alphabetical insertion).\n\nPhase 1 (#184) merged at `a8c7b3e` shipped the conductor, agent, slash command, ADR-0022, methodology doc, templates, and cross-references; Phase 2 is the deferred bot follow-up named in the design spec and in the issue body's Phase 2 scope.\n\n## Notes for reviewers\n\n- **Stand-alone prompt.** `PROMPT.md` does not `Read` or import any Phase 1 file. The behaviour-difference list at the top of the prompt encodes how the headless variant diverges from the interactive conductor (auto-resume on idempotency match, refuse on ambiguity, no `AskUserQuestion`, etc.). Drift between the two is caught by them sharing the same design spec — not by sharing source.\n- **Workflow placeholder.** The `Notify operator (placeholder ...)` step exists so the workflow is a real, lintable, runnable contract today (passes `actionlint`, `zizmor`, `pr-title.yml`) without the template choosing a specific Claude Code action. Adopters replace that one step. The README's \"Setup checklist\" walks through it.\n- **Concurrency.** `concurrency.group: issue-breakdown-${{ github.event.issue.number }}` keys per issue; `cancel-in-progress: false` is load-bearing because `gh issue edit --body` is last-write-wins and not safe to interrupt mid-write.\n- **Permissions.** Narrowed at the job level (`contents: write` for `feat/*` + `chore/*` branch pushes; `issues: write` for comment / edit body / remove label; `pull-requests: write` for `gh pr create`). Top-level remains `contents: read` so the placeholder doesn't accidentally inherit broader rights if the job key is renamed.\n- **`fetch-depth: 0`** on checkout so the bot can resolve `<integration-branch>` via `git symbolic-ref refs/remotes/origin/HEAD` and cut feature branches off it — same Shape A / Shape B detection the interactive agent uses.\n\n## Spec / design\n\n- Design spec: `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` § \"Phase 2 — operational bot\".\n- ADR: `docs/adr/0022-add-issue-breakdown-track.md`.\n- Methodology: `docs/issue-breakdown-track.md`.\n- Tracking issue: #183.\n\n## Test plan\n\n- [x] `npm run verify` green locally (test:scripts, check:automation-registry, check:agents, check:links, check:adr-index, check:commands, check:script-docs, check:workflow-docs, check:product-page, check:sites-tokens-mirror, check:frontmatter, check:obsidian, check:obsidian-assets, check:specs, check:roadmaps, check:traceability, check:token-budget all pass).\n- [ ] CI: `actionlint`, `zizmor`, `pr-title`, `verify`, `gitleaks`, `typos` green on this PR.\n- [ ] Reviewer-driven: confirm the workflow appears in the GitHub Actions tab after merge; apply the `breakdown-me` label to a test issue and observe the placeholder comment fires (or, if a Claude Code runner has been wired in the meantime, observe slice PRs).\n- [ ] After merge, update issue #183's Phase 2 checkboxes.\n\nRefs #183.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093546398,
      "node_id": "CE_lADOSNUxQM8AAAABBGdJYs8AAAAF17Ehng",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093546398",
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
      "created_at": "2026-05-02T12:16:06Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
        "id": 4368845154,
        "node_id": "PR_kwDOSNUxQM7Xouwf",
        "number": 200,
        "title": "feat(issue-breakdown): Phase 2 — operational bot + workflow trigger",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-02T12:05:47Z",
        "updated_at": "2026-05-02T12:16:08Z",
        "closed_at": "2026-05-02T12:16:06Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/200.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/200.patch",
          "merged_at": "2026-05-02T12:16:06Z"
        },
        "body": "## Summary\n\nPhase 2 of the issue-breakdown track (issue #183). Ships the headless variant of `/issue:breakdown` so the `breakdown-me` label fires the bot end-to-end once an adopter wires a Claude Code runner.\n\n- `agents/operational/issue-breakdown-bot/PROMPT.md` — stand-alone source-of-truth prompt. No transclusion of Phase 1 surfaces; sync with the interactive conductor and specialist agent flows through the shared design spec at `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` (per the file-level boundary required by the design and ADR-0022).\n- `agents/operational/issue-breakdown-bot/README.md` — operator setup checklist, label semantics, trigger contract, refusal vs success outputs.\n- `.github/workflows/issue-breakdown-bot.yml` — `on: issues.labeled` filtered to `breakdown-me`, per-issue concurrency group (`cancel-in-progress: false` so queued runs wait rather than race the parent-issue body edit), narrow `contents: write` / `issues: write` / `pull-requests: write` job permissions, SHA-pinned `actions/checkout` (matches the `verify.yml` pin so `actions-bump-bot` keeps both in lockstep). The model-invocation step is intentionally a placeholder so adopters wire their preferred Claude Code action without the template baking in a specific provider; until wired, the workflow posts a one-time comment to the issue explaining the gap.\n- `tools/automation-registry.yml` — registers the new `operational-agent:issue-breakdown-bot` and `workflow:issue-breakdown-bot` entries (alphabetical insertion).\n\nPhase 1 (#184) merged at `a8c7b3e` shipped the conductor, agent, slash command, ADR-0022, methodology doc, templates, and cross-references; Phase 2 is the deferred bot follow-up named in the design spec and in the issue body's Phase 2 scope.\n\n## Notes for reviewers\n\n- **Stand-alone prompt.** `PROMPT.md` does not `Read` or import any Phase 1 file. The behaviour-difference list at the top of the prompt encodes how the headless variant diverges from the interactive conductor (auto-resume on idempotency match, refuse on ambiguity, no `AskUserQuestion`, etc.). Drift between the two is caught by them sharing the same design spec — not by sharing source.\n- **Workflow placeholder.** The `Notify operator (placeholder ...)` step exists so the workflow is a real, lintable, runnable contract today (passes `actionlint`, `zizmor`, `pr-title.yml`) without the template choosing a specific Claude Code action. Adopters replace that one step. The README's \"Setup checklist\" walks through it.\n- **Concurrency.** `concurrency.group: issue-breakdown-${{ github.event.issue.number }}` keys per issue; `cancel-in-progress: false` is load-bearing because `gh issue edit --body` is last-write-wins and not safe to interrupt mid-write.\n- **Permissions.** Narrowed at the job level (`contents: write` for `feat/*` + `chore/*` branch pushes; `issues: write` for comment / edit body / remove label; `pull-requests: write` for `gh pr create`). Top-level remains `contents: read` so the placeholder doesn't accidentally inherit broader rights if the job key is renamed.\n- **`fetch-depth: 0`** on checkout so the bot can resolve `<integration-branch>` via `git symbolic-ref refs/remotes/origin/HEAD` and cut feature branches off it — same Shape A / Shape B detection the interactive agent uses.\n\n## Spec / design\n\n- Design spec: `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` § \"Phase 2 — operational bot\".\n- ADR: `docs/adr/0022-add-issue-breakdown-track.md`.\n- Methodology: `docs/issue-breakdown-track.md`.\n- Tracking issue: #183.\n\n## Test plan\n\n- [x] `npm run verify` green locally (test:scripts, check:automation-registry, check:agents, check:links, check:adr-index, check:commands, check:script-docs, check:workflow-docs, check:product-page, check:sites-tokens-mirror, check:frontmatter, check:obsidian, check:obsidian-assets, check:specs, check:roadmaps, check:traceability, check:token-budget all pass).\n- [ ] CI: `actionlint`, `zizmor`, `pr-title`, `verify`, `gitleaks`, `typos` green on this PR.\n- [ ] Reviewer-driven: confirm the workflow appears in the GitHub Actions tab after merge; apply the `breakdown-me` label to a test issue and observe the placeholder comment fires (or, if a Claude Code runner has been wired in the meantime, observe slice PRs).\n- [ ] After merge, update issue #183's Phase 2 checkboxes.\n\nRefs #183.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093546386,
      "node_id": "ME_lADOSNUxQM8AAAABBGdJYs8AAAAF17Ehkg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093546386",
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
      "commit_id": "5835800f003b4ab2867aafb984ad7c6422038e2b",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/5835800f003b4ab2867aafb984ad7c6422038e2b",
      "created_at": "2026-05-02T12:16:06Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
        "id": 4368845154,
        "node_id": "PR_kwDOSNUxQM7Xouwf",
        "number": 200,
        "title": "feat(issue-breakdown): Phase 2 — operational bot + workflow trigger",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-02T12:05:47Z",
        "updated_at": "2026-05-02T12:16:08Z",
        "closed_at": "2026-05-02T12:16:06Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/200",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/200",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/200.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/200.patch",
          "merged_at": "2026-05-02T12:16:06Z"
        },
        "body": "## Summary\n\nPhase 2 of the issue-breakdown track (issue #183). Ships the headless variant of `/issue:breakdown` so the `breakdown-me` label fires the bot end-to-end once an adopter wires a Claude Code runner.\n\n- `agents/operational/issue-breakdown-bot/PROMPT.md` — stand-alone source-of-truth prompt. No transclusion of Phase 1 surfaces; sync with the interactive conductor and specialist agent flows through the shared design spec at `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` (per the file-level boundary required by the design and ADR-0022).\n- `agents/operational/issue-breakdown-bot/README.md` — operator setup checklist, label semantics, trigger contract, refusal vs success outputs.\n- `.github/workflows/issue-breakdown-bot.yml` — `on: issues.labeled` filtered to `breakdown-me`, per-issue concurrency group (`cancel-in-progress: false` so queued runs wait rather than race the parent-issue body edit), narrow `contents: write` / `issues: write` / `pull-requests: write` job permissions, SHA-pinned `actions/checkout` (matches the `verify.yml` pin so `actions-bump-bot` keeps both in lockstep). The model-invocation step is intentionally a placeholder so adopters wire their preferred Claude Code action without the template baking in a specific provider; until wired, the workflow posts a one-time comment to the issue explaining the gap.\n- `tools/automation-registry.yml` — registers the new `operational-agent:issue-breakdown-bot` and `workflow:issue-breakdown-bot` entries (alphabetical insertion).\n\nPhase 1 (#184) merged at `a8c7b3e` shipped the conductor, agent, slash command, ADR-0022, methodology doc, templates, and cross-references; Phase 2 is the deferred bot follow-up named in the design spec and in the issue body's Phase 2 scope.\n\n## Notes for reviewers\n\n- **Stand-alone prompt.** `PROMPT.md` does not `Read` or import any Phase 1 file. The behaviour-difference list at the top of the prompt encodes how the headless variant diverges from the interactive conductor (auto-resume on idempotency match, refuse on ambiguity, no `AskUserQuestion`, etc.). Drift between the two is caught by them sharing the same design spec — not by sharing source.\n- **Workflow placeholder.** The `Notify operator (placeholder ...)` step exists so the workflow is a real, lintable, runnable contract today (passes `actionlint`, `zizmor`, `pr-title.yml`) without the template choosing a specific Claude Code action. Adopters replace that one step. The README's \"Setup checklist\" walks through it.\n- **Concurrency.** `concurrency.group: issue-breakdown-${{ github.event.issue.number }}` keys per issue; `cancel-in-progress: false` is load-bearing because `gh issue edit --body` is last-write-wins and not safe to interrupt mid-write.\n- **Permissions.** Narrowed at the job level (`contents: write` for `feat/*` + `chore/*` branch pushes; `issues: write` for comment / edit body / remove label; `pull-requests: write` for `gh pr create`). Top-level remains `contents: read` so the placeholder doesn't accidentally inherit broader rights if the job key is renamed.\n- **`fetch-depth: 0`** on checkout so the bot can resolve `<integration-branch>` via `git symbolic-ref refs/remotes/origin/HEAD` and cut feature branches off it — same Shape A / Shape B detection the interactive agent uses.\n\n## Spec / design\n\n- Design spec: `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` § \"Phase 2 — operational bot\".\n- ADR: `docs/adr/0022-add-issue-breakdown-track.md`.\n- Methodology: `docs/issue-breakdown-track.md`.\n- Tracking issue: #183.\n\n## Test plan\n\n- [x] `npm run verify` green locally (test:scripts, check:automation-registry, check:agents, check:links, check:adr-index, check:commands, check:script-docs, check:workflow-docs, check:product-page, check:sites-tokens-mirror, check:frontmatter, check:obsidian, check:obsidian-assets, check:specs, check:roadmaps, check:traceability, check:token-budget all pass).\n- [ ] CI: `actionlint`, `zizmor`, `pr-title`, `verify`, `gitleaks`, `typos` green on this PR.\n- [ ] Reviewer-driven: confirm the workflow appears in the GitHub Actions tab after merge; apply the `breakdown-me` label to a test issue and observe the placeholder comment fires (or, if a Claude Code runner has been wired in the meantime, observe slice PRs).\n- [ ] After merge, update issue #183's Phase 2 checkboxes.\n\nRefs #183.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/200/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [],
  "reviewComments": []
}
```

</details>
