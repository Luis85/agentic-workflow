---
number: 144
kind: pull-request
type: pull-request
type_locked: false
title: "feat(product-box): add design spec and implementation plan"
aliases:
  - "feat(product-box): add design spec and implementation plan"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/144
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T15:01:27Z
updated_at: 2026-05-01T15:25:36Z
closed_at: 2026-05-01T15:25:34Z
comments_count: 4
events_count: 14
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T15:25:34Z
merge_commit_sha: 14c58b560a3696b8c2ce249f850d03d2fcd88a98
base_ref: main
head_ref: feat/product-box-design
review_count: 3
review_comments_count: 5
commit_count: 5
changed_files: 2
additions: 2631
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(product-box): add design spec and implementation plan

Source: https://github.com/Luis85/agentic-workflow/pull/144

## Body

## Summary

Add the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.

This PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.

**Tracking issue:** #145 (canonical entry point for picking up the implementation).

## What this delivers

- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.
- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.

## Design decisions (locked during brainstorming)

- **Standalone page** at `sites/box/` (own URL).
- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.
- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.
- **Minimal content:** name, tagline, three features, target user.
- **Project-level scope** (one box per repo). Feature-level boxes deferred.
- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.
- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.
- **Status pill + footer date+stage** signal "envisioned vs shipping".
- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).

## Reviewer verdicts

- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).
- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).

## Verify gate

`npm run verify` is green locally on this branch.

## Out of scope (defers to implementation PR)

- ADR-0017 itself.
- `docs/product-box.md` methodology doc.
- All code, agents, skills, slash commands, tests, sites/box/ artifacts.
- Index updates (README, MEMORY, CLAUDE, sink).

The plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.

## Test plan

- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.
- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).
- [ ] Confirm tracking issue #145 references this PR.
- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.

Closes nothing on its own. Implementation work tracked in #145.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4359957186

- Author: Luis85
- Created: 2026-05-01T15:08:55Z
- Updated: 2026-05-01T15:08:55Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#issuecomment-4359957186

Codex review addressed in 593c2f7:

- **F1 (line 91)** — replaced hardcoded `cd D:/Projects/agentic-workflow` with "From the repository root:" so the plan is portable for any adopter.
- **F2 (8 occurrences across Chunks 2, 3, 6, 7)** — switched single-file TDD steps from `npm run test:scripts -- <file>` (which the runner discards) to `node --test --import tsx <file>`, matching the existing preamble note about test execution.

`npm run verify` green locally on the new tip. Re-requesting review.

@codex review

### Comment 4359982938

- Author: Luis85
- Created: 2026-05-01T15:14:12Z
- Updated: 2026-05-01T15:14:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#issuecomment-4359982938

Codex round 2 addressed in 3d781bd:

- **F3 (spec §9, §10.1)** — aligned test paths with the existing runner glob. Replaced `tests/product-box/` with `tests/scripts/product-box/` so `scripts/test-scripts.ts` (globs `tests/scripts/**/*.test.ts`) picks them up automatically. No runner config change needed. Plan was already correct on this; only the spec drifted.
- **F4 (spec §6.4 vs §6.5)** — removed contradictory stylesheet sentence in §6.4. Card styles live in root `sites/styles.css` only; product page does not link to the box stylesheet. Matches §6.5 ownership rule.

`npm run verify` green on the new tip.

@codex review

### Comment 4360008249

- Author: Luis85
- Created: 2026-05-01T15:19:20Z
- Updated: 2026-05-01T15:19:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#issuecomment-4360008249

Codex round 3 addressed in 37a8f5b:

- **F5 (plan Chunk 1 Task 1.1)** — replaced the broken copy-from-main / `git restore` cleanup dance with a presence check. The wording was internally inconsistent (`git restore` errors on untracked paths) and obsolete: once this PR merges, both files are tracked on `main` and the new worktree inherits them automatically. Step 3 now just confirms presence and aborts cleanly if the design PR has not yet landed.

`npm run verify` green on the new tip.

@codex review

### Comment 4360022117

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-01T15:22:08Z
- Updated: 2026-05-01T15:22:08Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#issuecomment-4360022117

Codex Review: Didn't find any major issues. More of your lovely PRs please.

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
    "id": 25074071644,
    "node_id": "HRDE_lADOSNUxQM8AAAABBCz-QM8AAAAF1of4XA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074071644",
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
    "created_at": "2026-05-01T15:25:36Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25074070686,
    "node_id": "CE_lADOSNUxQM8AAAABBCz-QM8AAAAF1of0ng",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074070686",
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
    "created_at": "2026-05-01T15:25:34Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25074070621,
    "node_id": "ME_lADOSNUxQM8AAAABBCz-QM8AAAAF1of0XQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074070621",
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
    "commit_id": "14c58b560a3696b8c2ce249f850d03d2fcd88a98",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/14c58b560a3696b8c2ce249f850d03d2fcd88a98",
    "created_at": "2026-05-01T15:25:34Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073975887,
    "node_id": "SE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oaCTw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073975887",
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
    "created_at": "2026-05-01T15:22:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073975859,
    "node_id": "MEE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oaCMw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073975859",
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
    "created_at": "2026-05-01T15:22:09Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073893482,
    "node_id": "SE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oVAag",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073893482",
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
    "created_at": "2026-05-01T15:19:22Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073893424,
    "node_id": "MEE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oVAMA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073893424",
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
    "created_at": "2026-05-01T15:19:22Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073889757,
    "node_id": "REFE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oUx3Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073889757",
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
    "commit_id": "37a8f5bed604a99cd886ced5cd7e020fc8f4ca85",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/37a8f5bed604a99cd886ced5cd7e020fc8f4ca85",
    "created_at": "2026-05-01T15:19:15Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073742626,
    "node_id": "SE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oLzIg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073742626",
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
    "created_at": "2026-05-01T15:14:13Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073742603,
    "node_id": "MEE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oLzCw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073742603",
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
    "created_at": "2026-05-01T15:14:13Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073737498,
    "node_id": "REFE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oLfGg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073737498",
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
    "commit_id": "3d781bd734bd49ccec53256cd9d3b3a085c0eba0",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3d781bd734bd49ccec53256cd9d3b3a085c0eba0",
    "created_at": "2026-05-01T15:14:04Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073582884,
    "node_id": "SE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oCDJA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073582884",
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
    "created_at": "2026-05-01T15:08:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073582854,
    "node_id": "MEE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oCDBg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073582854",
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
    "created_at": "2026-05-01T15:08:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25073578695,
    "node_id": "REFE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oByxw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073578695",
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
    "commit_id": "593c2f7aa99668b8c6410953333475f926fe0e81",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/593c2f7aa99668b8c6410953333475f926fe0e81",
    "created_at": "2026-05-01T15:08:47Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
      "id": 4365024832,
      "node_id": "PR_kwDOSNUxQM7Xcvq1",
      "number": 144,
      "title": "feat(product-box): add design spec and implementation plan",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-05-01T15:01:27Z",
      "updated_at": "2026-05-01T15:25:36Z",
      "closed_at": "2026-05-01T15:25:34Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
        "merged_at": "2026-05-01T15:25:34Z"
      },
      "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4211706684

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 77e10e3dda6808446d94ac7c79dc6aaa490af21e
- Submitted: 2026-05-01T15:04:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#pullrequestreview-4211706684


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `77e10e3dda`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4211743805

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 593c2f7aa99668b8c6410953333475f926fe0e81
- Submitted: 2026-05-01T15:11:57Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#pullrequestreview-4211743805


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `593c2f7aa9`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4211780626

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 3d781bd734bd49ccec53256cd9d3b3a085c0eba0
- Submitted: 2026-05-01T15:17:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#pullrequestreview-4211780626


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `3d781bd734`
    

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

### Review Comment 3173703780

- Author: chatgpt-codex-connector[bot]
- Path: docs/superpowers/plans/2026-05-01-product-box.md
- Line: 91
- Commit: 77e10e3dda6808446d94ac7c79dc6aaa490af21e
- Created: 2026-05-01T15:04:58Z
- Updated: 2026-05-01T15:04:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173703780

```diff
@@ -0,0 +1,2361 @@
+# Product Box Implementation Plan
+
+> **For agentic workers:** REQUIRED: Use `superpowers:subagent-driven-development` (if subagents available) or `superpowers:executing-plans` to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.
+
+**Goal:** Add a `product-box` feature to the Specorator template — a stage-aware, public visualization of the envisioned product that pairs with the existing product page through a marker-slot contract.
+
+**Architecture:** A skill orchestrates content (source resolution, user prompts, `box.yml` cache); a dedicated agent renders content (HTML, CSS, SVG, slot injection). The seam between them is a single typed YAML file. Verify-gate enforces schema, brand tokens, slot-marker integrity, and asset references.
+
+**Tech Stack:** TypeScript via `tsx`, `node:test` for unit tests, the existing `yaml` package for parsing, plain HTML/CSS for the output, the existing GitHub Pages workflow for deploy.
+
+**Note on test execution:** The repo's `npm run test:scripts` discovers all `tests/scripts/**/*.test.ts` and runs them; trailing path arguments are ignored. To run a single test file during TDD, call the runner directly:
+
+```bash
+node --test --import tsx tests/scripts/product-box/<file>.test.ts
+```
+
+Use `npm run test:scripts` for the full suite (verify-gate equivalent).
+
+**Spec source of truth:** [`docs/superpowers/specs/2026-05-01-product-box-design.md`](../specs/2026-05-01-product-box-design.md).
+
+---
+
+## File Structure
+
+### New files
+
+```
+.claude/skills/product-box/SKILL.md                orchestrator skill
+.claude/skills/product-box/README.md               folder entry doc
+.claude/agents/product-box-designer.md             renderer agent
+.claude/commands/product/box.md                    slash /product:box
+sites/box/box.yml                                  canonical content cache (sample)
+sites/box/index.html                               standalone box page
+sites/box/styles.css                               box-page styles (lifts brand tokens)
+sites/box/og-card.svg                              static social-share image
+sites/box/README.md                                folder entry doc
+docs/product-box.md                                methodology doc
+docs/adr/0017-add-product-box-feature.md           ADR
+
+scripts/lib/product-box/types.ts                   TypeScript types for box.yml
+scripts/lib/product-box/validate.ts                schema validator
+scripts/lib/product-box/skill-hash.ts              canonical sha256 over content fields
+scripts/lib/product-box/derive-status.ts           status derivation rule
+scripts/lib/product-box/derive-stage.ts            stage derivation rule
+scripts/lib/product-box/resolve-sources.ts         priority-chain source resolver
+scripts/lib/product-box/render.ts                  pure renderer (yaml -> html/css/svg)
+scripts/lib/product-box/inject-slot.ts             product-page slot injector
+scripts/check-product-box.ts                       verify-gate check (schema, slots, tokens, refs)
+
+tests/scripts/product-box/validate.test.ts
+tests/scripts/product-box/skill-hash.test.ts
+tests/scripts/product-box/derive-status.test.ts
+tests/scripts/product-box/derive-stage.test.ts
+tests/scripts/product-box/resolve-sources.test.ts
+tests/scripts/product-box/render.test.ts
+tests/scripts/product-box/inject-slot.test.ts
+tests/scripts/product-box/check-product-box.test.ts
+tests/scripts/product-box/fixtures/*.yml
+tests/scripts/product-box/snapshots/*.html
+tests/scripts/product-box/README.md
+```
+
+### Modified files
+
+```
+sites/index.html                                    + slot markers, + card stylesheet link
+sites/styles.css                                    + .product-box-card and .status-pill variants
+.claude/agents/product-page-designer.md             + slot-ownership note
+.claude/skills/product-page/SKILL.md                + slot-preservation rule
+.claude/skills/orchestrate/SKILL.md                 + auto-hook calls
+README.md                                           + skill row
+.claude/memory/MEMORY.md                            + index entry
+CLAUDE.md                                           + table row if surfaced
+docs/sink.md                                        + sites/box/ + box.yml destinations
+scripts/lib/tasks.ts                                + check:product-box entry
+package.json                                        + check:product-box npm script
+```
+
+---
+
+## Chunk 1: Foundation — branch, ADR, methodology doc
+
+### Task 1.1: Create topic branch via worktree
+
+**Files:**
+- New: `.worktrees/product-box/` (worktree path)
+
+- [ ] **Step 1: Create the worktree and branch**
+
+```bash
+cd D:/Projects/agentic-workflow
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove machine-specific path from worktree setup**

The first execution step hardcodes `cd D:/Projects/agentic-workflow`, which will fail for anyone not using that exact Windows path and blocks the plan before branch creation. Since this plan is repo documentation intended for broad reuse, the command should be path-agnostic (for example, assume the user is already at repo root or use a placeholder path).

Useful? React with 👍 / 👎.

### Review Comment 3173703782

- Author: chatgpt-codex-connector[bot]
- Path: docs/superpowers/plans/2026-05-01-product-box.md
- Line: 445
- Commit: 77e10e3dda6808446d94ac7c79dc6aaa490af21e
- Created: 2026-05-01T15:04:58Z
- Updated: 2026-05-01T15:04:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173703782

```diff
@@ -0,0 +1,2361 @@
+# Product Box Implementation Plan
+
+> **For agentic workers:** REQUIRED: Use `superpowers:subagent-driven-development` (if subagents available) or `superpowers:executing-plans` to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.
+
+**Goal:** Add a `product-box` feature to the Specorator template — a stage-aware, public visualization of the envisioned product that pairs with the existing product page through a marker-slot contract.
+
+**Architecture:** A skill orchestrates content (source resolution, user prompts, `box.yml` cache); a dedicated agent renders content (HTML, CSS, SVG, slot injection). The seam between them is a single typed YAML file. Verify-gate enforces schema, brand tokens, slot-marker integrity, and asset references.
+
+**Tech Stack:** TypeScript via `tsx`, `node:test` for unit tests, the existing `yaml` package for parsing, plain HTML/CSS for the output, the existing GitHub Pages workflow for deploy.
+
+**Note on test execution:** The repo's `npm run test:scripts` discovers all `tests/scripts/**/*.test.ts` and runs them; trailing path arguments are ignored. To run a single test file during TDD, call the runner directly:
+
+```bash
+node --test --import tsx tests/scripts/product-box/<file>.test.ts
+```
+
+Use `npm run test:scripts` for the full suite (verify-gate equivalent).
+
+**Spec source of truth:** [`docs/superpowers/specs/2026-05-01-product-box-design.md`](../specs/2026-05-01-product-box-design.md).
+
+---
+
+## File Structure
+
+### New files
+
+```
+.claude/skills/product-box/SKILL.md                orchestrator skill
+.claude/skills/product-box/README.md               folder entry doc
+.claude/agents/product-box-designer.md             renderer agent
+.claude/commands/product/box.md                    slash /product:box
+sites/box/box.yml                                  canonical content cache (sample)
+sites/box/index.html                               standalone box page
+sites/box/styles.css                               box-page styles (lifts brand tokens)
+sites/box/og-card.svg                              static social-share image
+sites/box/README.md                                folder entry doc
+docs/product-box.md                                methodology doc
+docs/adr/0017-add-product-box-feature.md           ADR
+
+scripts/lib/product-box/types.ts                   TypeScript types for box.yml
+scripts/lib/product-box/validate.ts                schema validator
+scripts/lib/product-box/skill-hash.ts              canonical sha256 over content fields
+scripts/lib/product-box/derive-status.ts           status derivation rule
+scripts/lib/product-box/derive-stage.ts            stage derivation rule
+scripts/lib/product-box/resolve-sources.ts         priority-chain source resolver
+scripts/lib/product-box/render.ts                  pure renderer (yaml -> html/css/svg)
+scripts/lib/product-box/inject-slot.ts             product-page slot injector
+scripts/check-product-box.ts                       verify-gate check (schema, slots, tokens, refs)
+
+tests/scripts/product-box/validate.test.ts
+tests/scripts/product-box/skill-hash.test.ts
+tests/scripts/product-box/derive-status.test.ts
+tests/scripts/product-box/derive-stage.test.ts
+tests/scripts/product-box/resolve-sources.test.ts
+tests/scripts/product-box/render.test.ts
+tests/scripts/product-box/inject-slot.test.ts
+tests/scripts/product-box/check-product-box.test.ts
+tests/scripts/product-box/fixtures/*.yml
+tests/scripts/product-box/snapshots/*.html
+tests/scripts/product-box/README.md
+```
+
+### Modified files
+
+```
+sites/index.html                                    + slot markers, + card stylesheet link
+sites/styles.css                                    + .product-box-card and .status-pill variants
+.claude/agents/product-page-designer.md             + slot-ownership note
+.claude/skills/product-page/SKILL.md                + slot-preservation rule
+.claude/skills/orchestrate/SKILL.md                 + auto-hook calls
+README.md                                           + skill row
+.claude/memory/MEMORY.md                            + index entry
+CLAUDE.md                                           + table row if surfaced
+docs/sink.md                                        + sites/box/ + box.yml destinations
+scripts/lib/tasks.ts                                + check:product-box entry
+package.json                                        + check:product-box npm script
+```
+
+---
+
+## Chunk 1: Foundation — branch, ADR, methodology doc
+
+### Task 1.1: Create topic branch via worktree
+
+**Files:**
+- New: `.worktrees/product-box/` (worktree path)
+
+- [ ] **Step 1: Create the worktree and branch**
+
+```bash
+cd D:/Projects/agentic-workflow
+git worktree add -b feat/product-box .worktrees/product-box main
+cd .worktrees/product-box
+```
+
+Expected: `Preparing worktree (new branch 'feat/product-box')` followed by checkout output.
+
+- [ ] **Step 2: Confirm branch and clean state**
+
+```bash
+git status
+git rev-parse --abbrev-ref HEAD
+```
+
+Expected: `On branch feat/product-box`, clean tree.
+
+- [ ] **Step 3: Move spec and plan files from main into this branch**
+
+Both files were written on main but never committed there. Copy them into the worktree, then revert them on main.
+
+```bash
+mkdir -p docs/superpowers/specs docs/superpowers/plans
+cp ../../docs/superpowers/specs/2026-05-01-product-box-design.md docs/superpowers/specs/
+cp ../../docs/superpowers/plans/2026-05-01-product-box.md docs/superpowers/plans/
+```
+
+- [ ] **Step 4: Commit spec and plan files**
+
+```bash
+git add docs/superpowers/specs/2026-05-01-product-box-design.md \
+        docs/superpowers/plans/2026-05-01-product-box.md
+git commit -m "docs(product-box): add design spec and implementation plan"
+```
+
+- [ ] **Step 5: Clean up main**
+
+```bash
+cd ../../
+git restore docs/superpowers/specs/2026-05-01-product-box-design.md
+git restore docs/superpowers/plans/2026-05-01-product-box.md
+cd .worktrees/product-box
+```
+
+Expected: spec and plan removed from main working tree (preserved on `feat/product-box`).
+
+### Task 1.2: File ADR-0017
+
+**Files:**
+- Create: `docs/adr/0017-add-product-box-feature.md`
+
+- [ ] **Step 1: Run the new-adr skill or copy the template**
+
+```bash
+cp templates/adr-template.md docs/adr/0017-add-product-box-feature.md
+```
+
+- [ ] **Step 2: Fill ADR content**
+
+Replace the template body with:
+
+```markdown
+---
+id: ADR-0017
+title: Add product-box feature for early-stage envisioned-product visualization
+status: accepted
+date: 2026-05-01
+deciders:
+  - Specorator maintainer
+consulted:
+  - product-page-designer agent (slot contract)
+informed:
+  - orchestrate skill (auto-hooks)
+supersedes: []
+superseded-by: []
+tags: [product-page, visualization, agent, skill]
+---
+
+# ADR-0017 — Add product-box feature for early-stage envisioned-product visualization
+
+## Status
+
+Accepted
+
+## Context
+
+The Specorator template ships a `product-page` skill and `product-page-designer` agent that maintain `sites/index.html` for shipped or shipping products. The page must be grounded in repository artifacts; aspirational copy is forbidden.
+
+This leaves a gap. Between "raw idea" and "shipped product" — Stages 1 through 7 — there is no public visualization of what the team is building. Stakeholders, contributors, and the team itself benefit from seeing an envisioned product as soon as a brief, steering doc, or even just a conversation exists.
+
+A second artifact is needed: one that is intentionally aspirational ("envisioned"), kept clearly distinct from the grounded product page, evolves through the lifecycle stages, and coexists cleanly with the product page when both are present.
+
+## Decision
+
+We add a `product-box` feature: a stage-aware, public, deployable visualization of the envisioned product, paired with the existing product page through a marker-slot contract.
+
+Components:
+
+- New skill `.claude/skills/product-box/` (content orchestration: source priority, user prompts, `box.yml` cache).
+- New agent `.claude/agents/product-box-designer.md` (rendering: HTML, CSS, SVG, slot injection).
+- New slash command `.claude/commands/product/box.md`.
+- Project-level scope (one box per repo). Feature-level boxes are explicitly deferred.
+- Standalone page at `sites/box/index.html` (CSS-only 3D box with three faces).
+- Embeddable card injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `<!-- product-box-embed:end -->`.
+- Skill-orchestrates / agent-renders split with `sites/box/box.yml` as the typed seam.
+- Source priority chain: `chosen-brief.md` → `docs/steering/product.md` → `README.md` → conversation. Fresh repo with nothing → skill prompts user inline.
+- Status derivation: `release-notes.md` → `shipping`; `requirements.md` → `spec'd`; `chosen-brief.md` → `envisioned`; only `idea.md` or nothing → `concept`.
+- Auto-hook policy: orchestrate skill calls `/product:box` after `/spec:idea`, `/discovery:handoff`, `/spec:requirements`. Fire-and-forget; failure logs warning, never blocks the originating stage.
+
+## Considered options
+
+### Option A — Reuse `product-page-designer` agent
+
+Pros: fewer files, one agent to teach.
+Cons: conflates two content rules (grounded vs envisioned). The grounded contract on the product page is load-bearing; relaxing it for the box risks erosion.
+
+### Option B — Skill-orchestrates / agent-renders, dedicated agent (chosen)
+
+Pros: clean content / render seam at `box.yml`; user can edit yaml directly without reinvoking the agent; renderer is a pure function and snapshot-testable; symmetric with existing product-page pattern.
+Cons: one extra file (`box.yml`), slightly more conceptual surface.
+
+### Option C — Auto-evolving artifact, no dedicated agent
+
+Pros: lightest. Box always current.
+Cons: no agent judgment for tone or brand voice; hard to extend; contradicts existing convention of one narrow agent per concern.
+
+## Consequences
+
+### Positive
+
+- Adopters get a public, deployable visualization of their envisioned product as soon as a brief exists.
+- Box and product page coexist through a stable contract; neither blocks the other.
+- `box.yml` is human-editable; the workflow does not require running an agent for small copy tweaks.
+- The content / render split keeps the renderer unit-testable.
+
+### Negative
+
+- One additional skill, agent, slash command, ADR, and methodology doc to learn.
+- A second artifact under `sites/` doubles the surface for brand-token drift; mitigated by the verify-gate token check.
+
+### Neutral
+
+- Project-level scope only. If feature-level boxes are needed later, that warrants a follow-up ADR.
+
+## Compliance
+
+- New verify-gate check `scripts/check-product-box.ts` enforces `box.yml` schema, slot-marker integrity, brand-token usage, and asset reference resolution.
+- New unit tests under `tests/scripts/product-box/` cover the renderer (snapshot tests), source resolution, status derivation, and slot injection.
+- Manual one-shot before merge: open `sites/box/index.html`, eyeball at three viewport widths, toggle `prefers-reduced-motion`, confirm `og-card.svg` renders standalone.
+
+## References
+
+- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`.
+- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`.
+- Related: ADR-0016 (design system as skill), `.claude/skills/product-page/SKILL.md`, `.claude/agents/product-page-designer.md`.
+
+---
+
+> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.
+```
+
+- [ ] **Step 3: Update ADR index**
+
+```bash
+npm run fix:adr-index
+```
+
+Expected: `docs/adr/README.md` regenerated with ADR-0017 entry.
+
+- [ ] **Step 4: Verify ADR check passes**
+
+```bash
+npm run check:adr-index
+```
+
+Expected: exit 0, no output errors.
+
+- [ ] **Step 5: Commit**
+
+```bash
+git add docs/adr/0017-add-product-box-feature.md docs/adr/README.md
+git commit -m "docs(adr): file ADR-0017 for product-box feature"
+```
+
+### Task 1.3: Write methodology doc
+
+**Files:**
+- Create: `docs/product-box.md`
+
+- [ ] **Step 1: Write `docs/product-box.md`**
+
+Use this body verbatim (matches existing track-doc shape under `docs/`):
+
+```markdown
+---
+title: Product box
+folder: docs
+description: Stage-aware visualization of the envisioned product, paired with the public product page.
+entry_point: false
+---
+
+# Product box
+
+The **product box** is the early-stage visual companion to the public product page (`sites/index.html`). It exists to answer one question: *"What is this team building?"* — even before the product itself is shippable.
+
+## Where it sits
+
+| Stage | Box state | Page state |
+|---|---|---|
+| Pre-discovery | `Concept` (or absent) | absent |
+| Post-`/discovery:handoff` | `Envisioned` | absent or stub |
+| Post-`/spec:requirements` | `Spec'd` | grounded |
+| Post-`/spec:release` | `Shipping` | grounded, hero-feature |
+
+The box is regenerable across stages. The page is grounded; the box is intentionally aspirational.
+
+## How to use it
+
+1. Run `/product:box` (or invoke the `product-box` skill conversationally).
+2. The skill resolves content from this priority chain:
+   1. `discovery/<slug>/chosen-brief.md`
+   2. `docs/steering/product.md`
+   3. `README.md`
+   4. The current conversation.
+   If none of these are present, the skill prompts you inline for four fields: name, tagline, three features, and target user.
+3. The skill writes `sites/box/box.yml`. You can edit this file by hand; the skill preserves your edits on next regen and only refreshes metadata.
+4. The skill dispatches the `product-box-designer` agent to render `sites/box/index.html`, `sites/box/styles.css`, and `sites/box/og-card.svg`, and to inject a card into the product page at the marker slot.
+
+## Coexistence with the product page
+
+When both artifacts exist, the product page hosts an embedded card between paired marker comments:
+
+```html
+<!-- product-box-embed:start -->
+…card markup…
+<!-- product-box-embed:end -->
+```
+
+The box agent owns this slot. The product-page agent must not strip or rewrite content between the markers; if the markers are absent, the box agent appends them once.
+
+## What the box deliberately leaves out
+
+- Pricing, integrations, customer logos, metrics, roadmap commitments — anything that would be a marketing claim. The box is concept-tier; it shows the *envisioned* product, not a sales page.
+- Multi-product layouts. Project-level only.
+- Build-step dependencies. The box is plain HTML/CSS, directly openable.
+
+## See also
+
+- ADR-0017 — `docs/adr/0017-add-product-box-feature.md`
+- Spec — `docs/superpowers/specs/2026-05-01-product-box-design.md`
+- Plan — `docs/superpowers/plans/2026-05-01-product-box.md`
+- Skill — `.claude/skills/product-box/SKILL.md`
+- Agent — `.claude/agents/product-box-designer.md`
+```
+
+- [ ] **Step 2: Verify markdown links**
+
+```bash
+npm run check:links -- docs/product-box.md
+```
+
+Expected: exit 0.
+
+- [ ] **Step 3: Commit**
+
+```bash
+git add docs/product-box.md
+git commit -m "docs(product-box): add methodology doc"
+```
+
+---
+
+## Chunk 2: Box.yml schema and content libs
+
+This chunk builds the typed seam between skill and agent. Pure functions, fully unit-testable. No I/O outside the resolver and integration test.
+
+### Task 2.1: Define types
+
+**Files:**
+- Create: `scripts/lib/product-box/types.ts`
+
+- [ ] **Step 1: Write the failing test**
+
+`tests/scripts/product-box/validate.test.ts`:
+
+```typescript
+import { test } from "node:test";
+import assert from "node:assert/strict";
+import { validateBoxData } from "../../../scripts/lib/product-box/validate.ts";
+
+test("validateBoxData accepts a minimal valid object", () => {
+  const result = validateBoxData({
+    name: "Specorator",
+    tagline: "Specs first, code second.",
+    features: ["a.", "b.", "c."],
+    target_user: "Engineering teams.",
+  });
+  assert.equal(result.ok, true);
+});
+
+test("validateBoxData rejects missing name", () => {
+  const result = validateBoxData({
+    tagline: "x.",
+    features: ["a."],
+    target_user: "u.",
+  });
+  assert.equal(result.ok, false);
+  if (!result.ok) assert.match(result.errors.join("\n"), /name/);
+});
+
+test("validateBoxData rejects features count > 3", () => {
+  const result = validateBoxData({
+    name: "x",
+    tagline: "x.",
+    features: ["a.", "b.", "c.", "d."],
+    target_user: "u.",
+  });
+  assert.equal(result.ok, false);
+  if (!result.ok) assert.match(result.errors.join("\n"), /features/);
+});
+
+test("validateBoxData rejects empty features list", () => {
+  const result = validateBoxData({
+    name: "x",
+    tagline: "x.",
+    features: [],
+    target_user: "u.",
+  });
+  assert.equal(result.ok, false);
+});
+
+test("validateBoxData rejects tagline > 80 chars", () => {
+  const result = validateBoxData({
+    name: "x",
+    tagline: "x".repeat(81),
+    features: ["a."],
+    target_user: "u.",
+  });
+  assert.equal(result.ok, false);
+});
+
+test("validateBoxData rejects emoji in fields", () => {
+  const result = validateBoxData({
+    name: "Specorator 🚀",
+    tagline: "x.",
+    features: ["a."],
+    target_user: "u.",
+  });
+  assert.equal(result.ok, false);
+});
+```
+
+- [ ] **Step 2: Run the failing test**
+
+```bash
+npm run test:scripts -- tests/scripts/product-box/validate.test.ts
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use the direct Node test runner for single-test TDD steps**

This step claims to run one test file, but `npm run test:scripts -- ...` does not pass file filters in this repo (`scripts/test-scripts.ts` always discovers and runs all `tests/scripts/**/*.test.ts`). That means the plan’s TDD checkpoints can fail because of unrelated tests and are much slower than intended; the command should use `node --test --import tsx <file>` as noted at the top of the plan.

Useful? React with 👍 / 👎.

### Review Comment 3173731374

- Author: chatgpt-codex-connector[bot]
- Path: docs/superpowers/specs/2026-05-01-product-box-design.md
- Line: 211
- Commit: 593c2f7aa99668b8c6410953333475f926fe0e81
- Created: 2026-05-01T15:11:57Z
- Updated: 2026-05-01T15:11:57Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173731374

```diff
@@ -0,0 +1,282 @@
+# Product Box — Design
+
+**Status:** Draft for review.
+**Date:** 2026-05-01.
+**Author:** Brainstorming session, Specorator template repo.
+**Related ADR:** `docs/adr/0017-add-product-box-feature.md` (to be filed alongside implementation).
+**Pairs with:** [`product-page` skill](../../../.claude/skills/product-page/SKILL.md), [`product-page-designer` agent](../../../.claude/agents/product-page-designer.md).
+
+---
+
+## 1. Purpose
+
+Specorator already maintains a public **product page** (`sites/index.html`) that explains a shipped or shipping product. Earlier in a project's life — between "raw idea" and "shippable thing" — there is no grounded product to describe, but stakeholders, contributors, and the team itself benefit from seeing **what the envisioned product looks like**.
+
+The **product box** fills that gap. It is the early-stage visual companion to the product page: a literal "back-of-the-box" visualization of the envisioned product, generated as soon as the team has an idea or a chosen brief. It is intentionally aspirational; the product page remains grounded.
+
+Both artifacts coexist: the box stands alone at `/box/`, and the product page (when present) embeds a compact card that links to it.
+
+## 2. Goals
+
+- Produce a public, deployable visualization of the envisioned product as soon as a brief, steering doc, or even just a conversation exists.
+- Evolve the visualization through the Specorator lifecycle stages without manual rewrites.
+- Let an adopter understand the product at a glance without reading the full README.
+- Cooperate with `product-page` cleanly: one source of truth for envisioned content, embedded in the grounded product page through a stable contract.
+
+## 3. Non-goals
+
+- Replacing or competing with `product-page`. The box is concept-tier; the page is shipped-tier.
+- Pixel-perfect 3D photorealistic packaging renders. CSS-only is sufficient.
+- Multi-product or multi-feature boxes in one repo. Project-level only.
+- Cross-browser matrix beyond modern evergreen.
+- Visual regression testing.
+
+## 4. Architecture
+
+### 4.1 Component map
+
+```
+.claude/skills/product-box/SKILL.md         orchestrator: source resolution, prompts user, writes box.yml
+.claude/agents/product-box-designer.md      renderer: reads box.yml, emits HTML/CSS/SVG, fills product-page slot
+.claude/commands/product/box.md             slash /product:box -> invokes the skill
+sites/box/box.yml                           canonical content cache (human-editable)
+sites/box/index.html                        standalone product-box page (3D hero box)
+sites/box/styles.css                        box-specific styles (lifts specorator-design tokens)
+sites/box/og-card.svg                       static SVG mirror of the box front face for og:image
+sites/index.html                            product page; gets <!-- product-box-embed --> slot + card link
+docs/product-box.md                         methodology doc
+docs/adr/0017-add-product-box-feature.md    decision record
+```
+
+### 4.2 Skill-orchestrates / agent-renders split
+
+The skill owns content: it decides where data comes from, talks to the user when sources are missing, and writes `box.yml`. The agent owns rendering: given `box.yml`, it produces HTML, CSS, and SVG, and injects the embeddable card into `sites/index.html`. This separation makes the rendering step deterministic (a pure function of `box.yml`) and lets users edit `box.yml` directly without re-invoking the agent.
+
+### 4.3 Trigger paths
+
+1. **Slash command** — user runs `/product:box`. Invokes the skill.
+2. **Natural-language skill trigger** — phrases like "draft the box", "visualize this idea", "show the envisioned product".
+3. **Auto-hook from `orchestrate`** — fires after `/spec:idea`, `/discovery:handoff`, `/spec:requirements`. Fire-and-forget; failure logs warning, never blocks the originating stage.
+
+### 4.4 End-to-end flow
+
+```
+trigger
+  -> skill: resolve sources (chosen-brief.md > steering/product.md > README.md > conversation)
+  -> skill: if no sources, prompt user inline for 4 fields
+  -> skill: write/refresh sites/box/box.yml (preserves manual edits, refreshes metadata)
+  -> skill: dispatch product-box-designer agent
+  -> agent: invoke specorator-design skill (brand tokens)
+  -> agent: render sites/box/index.html, sites/box/styles.css, sites/box/og-card.svg
+  -> agent: inject card HTML into sites/index.html between markers (idempotent)
+  -> verify gate: schema, marker integrity, token usage, asset references
+  -> commit, deploy via existing pages.yml
+```
+
+### 4.5 Brand dependency
+
+The agent invokes the `specorator-design` skill before any HTML or CSS write. All colors, typography, radii, and shadows come from `colors_and_type.css` tokens (`var(--ink)`, `var(--paper)`, `var(--accent)`, `var(--highlighter)`, …). No invented tokens. If a needed token is missing, propose adding it to `colors_and_type.css` in a separate PR before using it. The non-negotiable brand rules (no emoji, no icons in product surfaces, cream paper not white, sentence-case headlines, lane coding) apply.
+
+## 5. Data: `box.yml`
+
+```yaml
+# sites/box/box.yml
+name: Specorator
+tagline: Specs first, code second.
+features:
+  - Humans decide what; specialist agents handle how.
+  - Every decision traceable across 11 stages.
+  - Open-source template, MIT licensed.
+target_user: Engineering teams shipping AI-assisted features.
+
+# auto-managed metadata (skill writes; user may edit but skill is source of truth on next run)
+status: envisioned   # concept | envisioned | spec'd | shipping
+stage: 3             # specorator stage 1-11, or 0 for pre-discovery
+sources:             # what skill read to fill content fields
+  - docs/steering/product.md
+  - README.md
+generated_at: 2026-05-01
+_skill_hash: <sha256 of name+tagline+features+target_user>
+```
+
+### 5.1 Field rules
+
+- **`name`** — string, required.
+- **`tagline`** — string, required, ≤ 80 characters (sentence-case, ends with period per brand rule).
+- **`features`** — list of 1 to 3 strings, required. Hard cap at 3 enforced by validator.
+- **`target_user`** — string, required.
+- **`status`** — derived: `release-notes.md` present → `shipping`; `requirements.md` present → `spec'd`; `chosen-brief.md` present → `envisioned`; only `idea.md` or nothing → `concept`.
+- **`stage`** — derived from latest `specs/*/workflow-state.md` if any feature is active, else `0`.
+- **`sources`** — list of file paths, recorded for footer provenance.
+- **`generated_at`** — ISO date, rewritten on every regen.
+- **`_skill_hash`** — sha256 over the YAML-canonical serialization of `{name, tagline, features, target_user}` with sorted top-level keys, list elements preserved in order, UTF-8 encoded, no trailing newline. Used to detect manual edits.
+
+### 5.2 Manual-edit preservation
+
+On regen, the skill computes the hash of the four content fields and compares to `_skill_hash`. Mismatch means a human edited the file. Behavior: keep content fields verbatim, refresh `status` / `stage` / `sources` / `generated_at` / `_skill_hash`. Commit body notes `preserved manual edits to box.yml`.
+
+### 5.3 Validation
+
+Schema check at skill exit:
+- All required fields present.
+- `features` length 1-3.
+- `tagline` ≤ 80 characters.
+- Tokens / brand: no `<img>` references, no emoji in fields.
+
+Failure → skill prompts user for the failing field, retries.
+
+## 6. Rendering
+
+### 6.1 Standalone page (`sites/box/index.html`)
+
+- **Hero:** CSS-only 3D box, `transform: perspective(...) rotateX rotateY`. Three visible faces.
+  - **Front face:** product `name` (large), `tagline` (medium), `status` pill top-right.
+  - **Top face:** `target_user`, stage marker (`Stage 3 of 11`).
+  - **Side face:** 3 feature bullets.
+- **Footer:** `Generated 2026-05-01 from docs/steering/product.md, README.md. Stage 3 of 11.` When `stage` is `0`, footer reads `Pre-discovery.` instead.
+- **Header:** minimal nav. Link back to `/` (product page) when `sites/index.html` exists. Link to repo.
+- **Meta tags:** `og:image` points to `sites/box/og-card.svg`; `og:title` = name; `og:description` = tagline.
+- **Accessibility:**
+  - 3D box wrapper has `aria-label="Product visualization of <name>"`.
+  - Face content is real DOM (not `background-image`); screen readers and crawlers see content.
+  - `@media (prefers-reduced-motion: reduce)` disables `transform`, falls back to flat layout.
+  - All face text meets WCAG AA contrast against face background.
+  - Card link in product page is keyboard-focusable with visible focus ring.
+
+### 6.2 Embeddable card (in product page)
+
+Plain rectangular card, ~320 px wide, no 3D, brand frame. Shows `name`, `tagline`, `status` pill, link `View product box →` to `/box/`.
+
+```html
+<!-- product-box-embed:start -->
+<a class="product-box-card" href="box/" aria-label="View product box for Specorator">
+  <span class="status-pill status-envisioned">Envisioned</span>
+  <h3>Specorator</h3>
+  <p>Specs first, code second.</p>
+  <span class="card-cta">View product box →</span>
+</a>
+<!-- product-box-embed:end -->
+```
+
+### 6.3 og-card SVG
+
+Static SVG mirror of the front face: name, tagline, status pill. No 3D. Sized 1200 × 630 for social previews. Generated by the agent in the same pass; no headless browser required.
+
+### 6.4 Slot injection rules
+
+- Agent searches `sites/index.html` for paired markers `<!-- product-box-embed:start -->` and `<!-- product-box-embed:end -->`.
+- Both present → replace everything between them. Idempotent.
+- Both absent → append the start marker, card, and end marker after the `<main>` opening tag (or after the `<header>` if no `<main>`). Report the change explicitly in the PR summary.
+- Start present without end (or vice versa) → refuse to write, surface error to user. Do not silently corrupt.
+- The card itself links to `box/`; styles live in `sites/box/styles.css`, which `sites/index.html` `<link>`s.
+
+### 6.5 Stylesheet ownership
+
+Card styles ride with the product page → live in the root `sites/styles.css`. Standalone-box-page styles ride with `/box/` → live in `sites/box/styles.css`. The renderer never adds card styles to the box stylesheet or vice versa.
+
+### 6.6 No invented tokens
+
+Renderer outputs only colors / type / radii / shadows present in `colors_and_type.css`. CI enforces by parsing `var(--…)` keys against the canonical token list.
+
+## 7. Error handling and edge cases
+
+| Case | Behavior |
+|---|---|
+| All sources missing, no conversation context | Skill prompts user inline for 4 fields. User can abort cleanly; no `box.yml` written. |
+| Multiple sources present | Highest-priority source wins. Lower ones recorded as `additional_sources` and shown in the footer. |
+| Source file unreadable / malformed | Skill warns, falls through to next priority, records skip reason in commit body. |
+| User edited `box.yml` | Content fields preserved verbatim; metadata refreshed. Commit body notes preservation. |
+| Product-page slot markers missing | Agent appends slot after `<main>` opening tag; PR summary states the addition. |
+| Product-page slot malformed (one marker missing) | Agent refuses to write; surfaces error to user. |
+| Product page absent entirely | Box page deploys solo; commit body notes `product-page not present — box standalone`. Slot added on next regen once page exists. |
+| Status downgrade (e.g. `requirements.md` deleted) | Status derives from current state; downgrade reflected; commit body explains. |
+| Working tree dirty in `sites/` during auto-hook | Agent refuses; asks user to commit or stash first. |
+| Auto-hook failure | Logs warning; never blocks the originating stage. User can re-run `/product:box` manually. |
+
+## 8. Verify-gate additions
+
+The existing verify gate adds:
+
+- **`box.yml` schema lint** — yaml parse, required fields, `features` length 1-3, `tagline` ≤ 80, no emoji.
+- **Slot-marker integrity** — `sites/index.html` has paired `product-box-embed:start`/`:end` markers (or neither).
+- **Token usage** — `var(--…)` keys in `sites/box/styles.css` and any added card styles intersect the canonical token list. No invented tokens.
+- **Asset reference resolution** — `og:image` and stylesheet paths in `sites/box/index.html` exist on disk.
+
+Runs on PRs that touch `sites/box/**`, `sites/index.html`, or `sites/styles.css`.
+
+## 9. Testing
+
+### 9.1 Unit-ish (renderer is pure)
+
+- Fixtures at `tests/product-box/fixtures/*.yml`, expected snapshots at `tests/product-box/snapshots/*.html`. `tests/product-box/` is a new test root; planning must confirm the repo's test runner / verify gate discovers it (add path to runner config if needed).
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align product-box test paths with the active test runner**

This section defines `tests/product-box/` as the new test root, but the repository test harness currently discovers only `tests/scripts/**/*.test.ts` (`scripts/test-scripts.ts`). If implementers follow this spec literally, product-box tests can be placed outside the discovered tree and `npm run test:scripts`/verify will miss them unless the runner is also updated, which weakens the quality gate for the feature.

Useful? React with 👍 / 👎.

### Review Comment 3173731378

- Author: chatgpt-codex-connector[bot]
- Path: docs/superpowers/specs/2026-05-01-product-box-design.md
- Line: 171
- Commit: 593c2f7aa99668b8c6410953333475f926fe0e81
- Created: 2026-05-01T15:11:57Z
- Updated: 2026-05-01T15:11:57Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173731378

```diff
@@ -0,0 +1,282 @@
+# Product Box — Design
+
+**Status:** Draft for review.
+**Date:** 2026-05-01.
+**Author:** Brainstorming session, Specorator template repo.
+**Related ADR:** `docs/adr/0017-add-product-box-feature.md` (to be filed alongside implementation).
+**Pairs with:** [`product-page` skill](../../../.claude/skills/product-page/SKILL.md), [`product-page-designer` agent](../../../.claude/agents/product-page-designer.md).
+
+---
+
+## 1. Purpose
+
+Specorator already maintains a public **product page** (`sites/index.html`) that explains a shipped or shipping product. Earlier in a project's life — between "raw idea" and "shippable thing" — there is no grounded product to describe, but stakeholders, contributors, and the team itself benefit from seeing **what the envisioned product looks like**.
+
+The **product box** fills that gap. It is the early-stage visual companion to the product page: a literal "back-of-the-box" visualization of the envisioned product, generated as soon as the team has an idea or a chosen brief. It is intentionally aspirational; the product page remains grounded.
+
+Both artifacts coexist: the box stands alone at `/box/`, and the product page (when present) embeds a compact card that links to it.
+
+## 2. Goals
+
+- Produce a public, deployable visualization of the envisioned product as soon as a brief, steering doc, or even just a conversation exists.
+- Evolve the visualization through the Specorator lifecycle stages without manual rewrites.
+- Let an adopter understand the product at a glance without reading the full README.
+- Cooperate with `product-page` cleanly: one source of truth for envisioned content, embedded in the grounded product page through a stable contract.
+
+## 3. Non-goals
+
+- Replacing or competing with `product-page`. The box is concept-tier; the page is shipped-tier.
+- Pixel-perfect 3D photorealistic packaging renders. CSS-only is sufficient.
+- Multi-product or multi-feature boxes in one repo. Project-level only.
+- Cross-browser matrix beyond modern evergreen.
+- Visual regression testing.
+
+## 4. Architecture
+
+### 4.1 Component map
+
+```
+.claude/skills/product-box/SKILL.md         orchestrator: source resolution, prompts user, writes box.yml
+.claude/agents/product-box-designer.md      renderer: reads box.yml, emits HTML/CSS/SVG, fills product-page slot
+.claude/commands/product/box.md             slash /product:box -> invokes the skill
+sites/box/box.yml                           canonical content cache (human-editable)
+sites/box/index.html                        standalone product-box page (3D hero box)
+sites/box/styles.css                        box-specific styles (lifts specorator-design tokens)
+sites/box/og-card.svg                       static SVG mirror of the box front face for og:image
+sites/index.html                            product page; gets <!-- product-box-embed --> slot + card link
+docs/product-box.md                         methodology doc
+docs/adr/0017-add-product-box-feature.md    decision record
+```
+
+### 4.2 Skill-orchestrates / agent-renders split
+
+The skill owns content: it decides where data comes from, talks to the user when sources are missing, and writes `box.yml`. The agent owns rendering: given `box.yml`, it produces HTML, CSS, and SVG, and injects the embeddable card into `sites/index.html`. This separation makes the rendering step deterministic (a pure function of `box.yml`) and lets users edit `box.yml` directly without re-invoking the agent.
+
+### 4.3 Trigger paths
+
+1. **Slash command** — user runs `/product:box`. Invokes the skill.
+2. **Natural-language skill trigger** — phrases like "draft the box", "visualize this idea", "show the envisioned product".
+3. **Auto-hook from `orchestrate`** — fires after `/spec:idea`, `/discovery:handoff`, `/spec:requirements`. Fire-and-forget; failure logs warning, never blocks the originating stage.
+
+### 4.4 End-to-end flow
+
+```
+trigger
+  -> skill: resolve sources (chosen-brief.md > steering/product.md > README.md > conversation)
+  -> skill: if no sources, prompt user inline for 4 fields
+  -> skill: write/refresh sites/box/box.yml (preserves manual edits, refreshes metadata)
+  -> skill: dispatch product-box-designer agent
+  -> agent: invoke specorator-design skill (brand tokens)
+  -> agent: render sites/box/index.html, sites/box/styles.css, sites/box/og-card.svg
+  -> agent: inject card HTML into sites/index.html between markers (idempotent)
+  -> verify gate: schema, marker integrity, token usage, asset references
+  -> commit, deploy via existing pages.yml
+```
+
+### 4.5 Brand dependency
+
+The agent invokes the `specorator-design` skill before any HTML or CSS write. All colors, typography, radii, and shadows come from `colors_and_type.css` tokens (`var(--ink)`, `var(--paper)`, `var(--accent)`, `var(--highlighter)`, …). No invented tokens. If a needed token is missing, propose adding it to `colors_and_type.css` in a separate PR before using it. The non-negotiable brand rules (no emoji, no icons in product surfaces, cream paper not white, sentence-case headlines, lane coding) apply.
+
+## 5. Data: `box.yml`
+
+```yaml
+# sites/box/box.yml
+name: Specorator
+tagline: Specs first, code second.
+features:
+  - Humans decide what; specialist agents handle how.
+  - Every decision traceable across 11 stages.
+  - Open-source template, MIT licensed.
+target_user: Engineering teams shipping AI-assisted features.
+
+# auto-managed metadata (skill writes; user may edit but skill is source of truth on next run)
+status: envisioned   # concept | envisioned | spec'd | shipping
+stage: 3             # specorator stage 1-11, or 0 for pre-discovery
+sources:             # what skill read to fill content fields
+  - docs/steering/product.md
+  - README.md
+generated_at: 2026-05-01
+_skill_hash: <sha256 of name+tagline+features+target_user>
+```
+
+### 5.1 Field rules
+
+- **`name`** — string, required.
+- **`tagline`** — string, required, ≤ 80 characters (sentence-case, ends with period per brand rule).
+- **`features`** — list of 1 to 3 strings, required. Hard cap at 3 enforced by validator.
+- **`target_user`** — string, required.
+- **`status`** — derived: `release-notes.md` present → `shipping`; `requirements.md` present → `spec'd`; `chosen-brief.md` present → `envisioned`; only `idea.md` or nothing → `concept`.
+- **`stage`** — derived from latest `specs/*/workflow-state.md` if any feature is active, else `0`.
+- **`sources`** — list of file paths, recorded for footer provenance.
+- **`generated_at`** — ISO date, rewritten on every regen.
+- **`_skill_hash`** — sha256 over the YAML-canonical serialization of `{name, tagline, features, target_user}` with sorted top-level keys, list elements preserved in order, UTF-8 encoded, no trailing newline. Used to detect manual edits.
+
+### 5.2 Manual-edit preservation
+
+On regen, the skill computes the hash of the four content fields and compares to `_skill_hash`. Mismatch means a human edited the file. Behavior: keep content fields verbatim, refresh `status` / `stage` / `sources` / `generated_at` / `_skill_hash`. Commit body notes `preserved manual edits to box.yml`.
+
+### 5.3 Validation
+
+Schema check at skill exit:
+- All required fields present.
+- `features` length 1-3.
+- `tagline` ≤ 80 characters.
+- Tokens / brand: no `<img>` references, no emoji in fields.
+
+Failure → skill prompts user for the failing field, retries.
+
+## 6. Rendering
+
+### 6.1 Standalone page (`sites/box/index.html`)
+
+- **Hero:** CSS-only 3D box, `transform: perspective(...) rotateX rotateY`. Three visible faces.
+  - **Front face:** product `name` (large), `tagline` (medium), `status` pill top-right.
+  - **Top face:** `target_user`, stage marker (`Stage 3 of 11`).
+  - **Side face:** 3 feature bullets.
+- **Footer:** `Generated 2026-05-01 from docs/steering/product.md, README.md. Stage 3 of 11.` When `stage` is `0`, footer reads `Pre-discovery.` instead.
+- **Header:** minimal nav. Link back to `/` (product page) when `sites/index.html` exists. Link to repo.
+- **Meta tags:** `og:image` points to `sites/box/og-card.svg`; `og:title` = name; `og:description` = tagline.
+- **Accessibility:**
+  - 3D box wrapper has `aria-label="Product visualization of <name>"`.
+  - Face content is real DOM (not `background-image`); screen readers and crawlers see content.
+  - `@media (prefers-reduced-motion: reduce)` disables `transform`, falls back to flat layout.
+  - All face text meets WCAG AA contrast against face background.
+  - Card link in product page is keyboard-focusable with visible focus ring.
+
+### 6.2 Embeddable card (in product page)
+
+Plain rectangular card, ~320 px wide, no 3D, brand frame. Shows `name`, `tagline`, `status` pill, link `View product box →` to `/box/`.
+
+```html
+<!-- product-box-embed:start -->
+<a class="product-box-card" href="box/" aria-label="View product box for Specorator">
+  <span class="status-pill status-envisioned">Envisioned</span>
+  <h3>Specorator</h3>
+  <p>Specs first, code second.</p>
+  <span class="card-cta">View product box →</span>
+</a>
+<!-- product-box-embed:end -->
+```
+
+### 6.3 og-card SVG
+
+Static SVG mirror of the front face: name, tagline, status pill. No 3D. Sized 1200 × 630 for social previews. Generated by the agent in the same pass; no headless browser required.
+
+### 6.4 Slot injection rules
+
+- Agent searches `sites/index.html` for paired markers `<!-- product-box-embed:start -->` and `<!-- product-box-embed:end -->`.
+- Both present → replace everything between them. Idempotent.
+- Both absent → append the start marker, card, and end marker after the `<main>` opening tag (or after the `<header>` if no `<main>`). Report the change explicitly in the PR summary.
+- Start present without end (or vice versa) → refuse to write, surface error to user. Do not silently corrupt.
+- The card itself links to `box/`; styles live in `sites/box/styles.css`, which `sites/index.html` `<link>`s.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use one stylesheet location for embedded card styles**

This rule says the embedded card styles live in `sites/box/styles.css`, but the next section states card styles must live in root `sites/styles.css`; these are conflicting contracts in the same spec. Following the §6.4 wording would couple product-page styling to the box stylesheet and contradict the ownership model, which can produce inconsistent implementations and drift between agent behavior and verify checks.

Useful? React with 👍 / 👎.

### Review Comment 3173757565

- Author: chatgpt-codex-connector[bot]
- Path: docs/superpowers/plans/2026-05-01-product-box.md
- Line: 131
- Commit: 3d781bd734bd49ccec53256cd9d3b3a085c0eba0
- Created: 2026-05-01T15:17:35Z
- Updated: 2026-05-01T15:17:35Z
- URL: https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173757565

```diff
@@ -0,0 +1,2362 @@
+# Product Box Implementation Plan
+
+> **For agentic workers:** REQUIRED: Use `superpowers:subagent-driven-development` (if subagents available) or `superpowers:executing-plans` to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.
+
+**Goal:** Add a `product-box` feature to the Specorator template — a stage-aware, public visualization of the envisioned product that pairs with the existing product page through a marker-slot contract.
+
+**Architecture:** A skill orchestrates content (source resolution, user prompts, `box.yml` cache); a dedicated agent renders content (HTML, CSS, SVG, slot injection). The seam between them is a single typed YAML file. Verify-gate enforces schema, brand tokens, slot-marker integrity, and asset references.
+
+**Tech Stack:** TypeScript via `tsx`, `node:test` for unit tests, the existing `yaml` package for parsing, plain HTML/CSS for the output, the existing GitHub Pages workflow for deploy.
+
+**Note on test execution:** The repo's `npm run test:scripts` discovers all `tests/scripts/**/*.test.ts` and runs them; trailing path arguments are ignored. To run a single test file during TDD, call the runner directly:
+
+```bash
+node --test --import tsx tests/scripts/product-box/<file>.test.ts
+```
+
+Use `npm run test:scripts` for the full suite (verify-gate equivalent).
+
+**Spec source of truth:** [`docs/superpowers/specs/2026-05-01-product-box-design.md`](../specs/2026-05-01-product-box-design.md).
+
+---
+
+## File Structure
+
+### New files
+
+```
+.claude/skills/product-box/SKILL.md                orchestrator skill
+.claude/skills/product-box/README.md               folder entry doc
+.claude/agents/product-box-designer.md             renderer agent
+.claude/commands/product/box.md                    slash /product:box
+sites/box/box.yml                                  canonical content cache (sample)
+sites/box/index.html                               standalone box page
+sites/box/styles.css                               box-page styles (lifts brand tokens)
+sites/box/og-card.svg                              static social-share image
+sites/box/README.md                                folder entry doc
+docs/product-box.md                                methodology doc
+docs/adr/0017-add-product-box-feature.md           ADR
+
+scripts/lib/product-box/types.ts                   TypeScript types for box.yml
+scripts/lib/product-box/validate.ts                schema validator
+scripts/lib/product-box/skill-hash.ts              canonical sha256 over content fields
+scripts/lib/product-box/derive-status.ts           status derivation rule
+scripts/lib/product-box/derive-stage.ts            stage derivation rule
+scripts/lib/product-box/resolve-sources.ts         priority-chain source resolver
+scripts/lib/product-box/render.ts                  pure renderer (yaml -> html/css/svg)
+scripts/lib/product-box/inject-slot.ts             product-page slot injector
+scripts/check-product-box.ts                       verify-gate check (schema, slots, tokens, refs)
+
+tests/scripts/product-box/validate.test.ts
+tests/scripts/product-box/skill-hash.test.ts
+tests/scripts/product-box/derive-status.test.ts
+tests/scripts/product-box/derive-stage.test.ts
+tests/scripts/product-box/resolve-sources.test.ts
+tests/scripts/product-box/render.test.ts
+tests/scripts/product-box/inject-slot.test.ts
+tests/scripts/product-box/check-product-box.test.ts
+tests/scripts/product-box/fixtures/*.yml
+tests/scripts/product-box/snapshots/*.html
+tests/scripts/product-box/README.md
+```
+
+### Modified files
+
+```
+sites/index.html                                    + slot markers, + card stylesheet link
+sites/styles.css                                    + .product-box-card and .status-pill variants
+.claude/agents/product-page-designer.md             + slot-ownership note
+.claude/skills/product-page/SKILL.md                + slot-preservation rule
+.claude/skills/orchestrate/SKILL.md                 + auto-hook calls
+README.md                                           + skill row
+.claude/memory/MEMORY.md                            + index entry
+CLAUDE.md                                           + table row if surfaced
+docs/sink.md                                        + sites/box/ + box.yml destinations
+scripts/lib/tasks.ts                                + check:product-box entry
+package.json                                        + check:product-box npm script
+```
+
+---
+
+## Chunk 1: Foundation — branch, ADR, methodology doc
+
+### Task 1.1: Create topic branch via worktree
+
+**Files:**
+- New: `.worktrees/product-box/` (worktree path)
+
+- [ ] **Step 1: Create the worktree and branch**
+
+From the repository root:
+
+```bash
+git worktree add -b feat/product-box .worktrees/product-box main
+cd .worktrees/product-box
+```
+
+Expected: `Preparing worktree (new branch 'feat/product-box')` followed by checkout output.
+
+- [ ] **Step 2: Confirm branch and clean state**
+
+```bash
+git status
+git rev-parse --abbrev-ref HEAD
+```
+
+Expected: `On branch feat/product-box`, clean tree.
+
+- [ ] **Step 3: Move spec and plan files from main into this branch**
+
+Both files were written on main but never committed there. Copy them into the worktree, then revert them on main.
+
+```bash
+mkdir -p docs/superpowers/specs docs/superpowers/plans
+cp ../../docs/superpowers/specs/2026-05-01-product-box-design.md docs/superpowers/specs/
+cp ../../docs/superpowers/plans/2026-05-01-product-box.md docs/superpowers/plans/
+```
+
+- [ ] **Step 4: Commit spec and plan files**
+
+```bash
+git add docs/superpowers/specs/2026-05-01-product-box-design.md \
+        docs/superpowers/plans/2026-05-01-product-box.md
+git commit -m "docs(product-box): add design spec and implementation plan"
+```
+
+- [ ] **Step 5: Clean up main**
+
+```bash
+cd ../../
+git restore docs/superpowers/specs/2026-05-01-product-box-design.md
+git restore docs/superpowers/plans/2026-05-01-product-box.md
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Replace untracked-file cleanup command on main**

Step 5 says these spec/plan files were “never committed” on `main`, but then uses `git restore` to remove them; `git restore` exits with `pathspec ... did not match any file(s) known to git` for untracked paths, so an implementer following this flow will hit a hard failure during cleanup. This is actionable because the same section explicitly defines the untracked-file scenario, so the command sequence is internally inconsistent and breaks the documented workflow.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
    "id": 3614636725,
    "node_id": "PR_kwDOSNUxQM7Xcvq1",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
    "number": 144,
    "state": "closed",
    "locked": false,
    "title": "feat(product-box): add design spec and implementation plan",
    "user": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-01T15:01:27Z",
    "updated_at": "2026-05-01T15:25:36Z",
    "closed_at": "2026-05-01T15:25:34Z",
    "merged_at": "2026-05-01T15:25:34Z",
    "merge_commit_sha": "14c58b560a3696b8c2ce249f850d03d2fcd88a98",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/37a8f5bed604a99cd886ced5cd7e020fc8f4ca85",
    "head": {
      "label": "Luis85:feat/product-box-design",
      "ref": "feat/product-box-design",
      "sha": "37a8f5bed604a99cd886ced5cd7e020fc8f4ca85",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "sha": "56d19a5a089491e9554aead53014249a05d2733e",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/144"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/37a8f5bed604a99cd886ced5cd7e020fc8f4ca85"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 5,
    "changed_files": 2,
    "additions": 2631,
    "deletions": 0
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359957186",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#issuecomment-4359957186",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "id": 4359957186,
      "node_id": "IC_kwDOSNUxQM8AAAABA9-qwg",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-01T15:08:55Z",
      "updated_at": "2026-05-01T15:08:55Z",
      "body": "Codex review addressed in 593c2f7:\n\n- **F1 (line 91)** — replaced hardcoded `cd D:/Projects/agentic-workflow` with \"From the repository root:\" so the plan is portable for any adopter.\n- **F2 (8 occurrences across Chunks 2, 3, 6, 7)** — switched single-file TDD steps from `npm run test:scripts -- <file>` (which the runner discards) to `node --test --import tsx <file>`, matching the existing preamble note about test execution.\n\n`npm run verify` green locally on the new tip. Re-requesting review.\n\n@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359957186/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359982938",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#issuecomment-4359982938",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "id": 4359982938,
      "node_id": "IC_kwDOSNUxQM8AAAABA-APWg",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-01T15:14:12Z",
      "updated_at": "2026-05-01T15:14:12Z",
      "body": "Codex round 2 addressed in 3d781bd:\n\n- **F3 (spec §9, §10.1)** — aligned test paths with the existing runner glob. Replaced `tests/product-box/` with `tests/scripts/product-box/` so `scripts/test-scripts.ts` (globs `tests/scripts/**/*.test.ts`) picks them up automatically. No runner config change needed. Plan was already correct on this; only the spec drifted.\n- **F4 (spec §6.4 vs §6.5)** — removed contradictory stylesheet sentence in §6.4. Card styles live in root `sites/styles.css` only; product page does not link to the box stylesheet. Matches §6.5 ownership rule.\n\n`npm run verify` green on the new tip.\n\n@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4359982938/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360008249",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#issuecomment-4360008249",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "id": 4360008249,
      "node_id": "IC_kwDOSNUxQM8AAAABA-ByOQ",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-01T15:19:20Z",
      "updated_at": "2026-05-01T15:19:20Z",
      "body": "Codex round 3 addressed in 37a8f5b:\n\n- **F5 (plan Chunk 1 Task 1.1)** — replaced the broken copy-from-main / `git restore` cleanup dance with a presence check. The wording was internally inconsistent (`git restore` errors on untracked paths) and obsolete: once this PR merges, both files are tracked on `main` and the new worktree inherits them automatically. Step 3 now just confirms presence and aborts cleanly if the design PR has not yet landed.\n\n`npm run verify` green on the new tip.\n\n@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360008249/reactions",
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
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360022117",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#issuecomment-4360022117",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
      "id": 4360022117,
      "node_id": "IC_kwDOSNUxQM8AAAABA-CoZQ",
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
      "created_at": "2026-05-01T15:22:08Z",
      "updated_at": "2026-05-01T15:22:08Z",
      "body": "Codex Review: Didn't find any major issues. More of your lovely PRs please.\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4360022117/reactions",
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
      "id": 25074071644,
      "node_id": "HRDE_lADOSNUxQM8AAAABBCz-QM8AAAAF1of4XA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074071644",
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
      "created_at": "2026-05-01T15:25:36Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25074070686,
      "node_id": "CE_lADOSNUxQM8AAAABBCz-QM8AAAAF1of0ng",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074070686",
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
      "created_at": "2026-05-01T15:25:34Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25074070621,
      "node_id": "ME_lADOSNUxQM8AAAABBCz-QM8AAAAF1of0XQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25074070621",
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
      "commit_id": "14c58b560a3696b8c2ce249f850d03d2fcd88a98",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/14c58b560a3696b8c2ce249f850d03d2fcd88a98",
      "created_at": "2026-05-01T15:25:34Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073975887,
      "node_id": "SE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oaCTw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073975887",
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
      "created_at": "2026-05-01T15:22:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073975859,
      "node_id": "MEE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oaCMw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073975859",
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
      "created_at": "2026-05-01T15:22:09Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073893482,
      "node_id": "SE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oVAag",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073893482",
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
      "created_at": "2026-05-01T15:19:22Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073893424,
      "node_id": "MEE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oVAMA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073893424",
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
      "created_at": "2026-05-01T15:19:22Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073889757,
      "node_id": "REFE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oUx3Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073889757",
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
      "commit_id": "37a8f5bed604a99cd886ced5cd7e020fc8f4ca85",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/37a8f5bed604a99cd886ced5cd7e020fc8f4ca85",
      "created_at": "2026-05-01T15:19:15Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073742626,
      "node_id": "SE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oLzIg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073742626",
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
      "created_at": "2026-05-01T15:14:13Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073742603,
      "node_id": "MEE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oLzCw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073742603",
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
      "created_at": "2026-05-01T15:14:13Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073737498,
      "node_id": "REFE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oLfGg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073737498",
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
      "commit_id": "3d781bd734bd49ccec53256cd9d3b3a085c0eba0",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/3d781bd734bd49ccec53256cd9d3b3a085c0eba0",
      "created_at": "2026-05-01T15:14:04Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073582884,
      "node_id": "SE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oCDJA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073582884",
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
      "created_at": "2026-05-01T15:08:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073582854,
      "node_id": "MEE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oCDBg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073582854",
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
      "created_at": "2026-05-01T15:08:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25073578695,
      "node_id": "REFE_lADOSNUxQM8AAAABBCz-QM8AAAAF1oByxw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25073578695",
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
      "commit_id": "593c2f7aa99668b8c6410953333475f926fe0e81",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/593c2f7aa99668b8c6410953333475f926fe0e81",
      "created_at": "2026-05-01T15:08:47Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
        "id": 4365024832,
        "node_id": "PR_kwDOSNUxQM7Xcvq1",
        "number": 144,
        "title": "feat(product-box): add design spec and implementation plan",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-05-01T15:01:27Z",
        "updated_at": "2026-05-01T15:25:36Z",
        "closed_at": "2026-05-01T15:25:34Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/144",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/144.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/144.patch",
          "merged_at": "2026-05-01T15:25:34Z"
        },
        "body": "## Summary\n\nAdd the design spec and TDD-ordered implementation plan for the **product-box** feature — an early-stage, public visualization of the envisioned product, paired with the existing public product page through a marker-slot contract.\n\nThis PR ships docs only. The implementation lands in a follow-up PR per the plan's Chunk 1.\n\n**Tracking issue:** #145 (canonical entry point for picking up the implementation).\n\n## What this delivers\n\n- **Spec** — `docs/superpowers/specs/2026-05-01-product-box-design.md` (~330 lines). Architecture, data schema, rendering rules, error handling, testing, file deltas, ADR scope.\n- **Plan** — `docs/superpowers/plans/2026-05-01-product-box.md` (~2.4k lines, 7 chunks). Builds new skill, agent, slash command, render libs, verify-gate check (`check:product-box`), tests, indexes, and ADR-0017.\n\n## Design decisions (locked during brainstorming)\n\n- **Standalone page** at `sites/box/` (own URL).\n- **Embeddable card** injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `:end`.\n- **3D hero box** on standalone page (CSS-only); flat 2D card embedded in product page.\n- **Minimal content:** name, tagline, three features, target user.\n- **Project-level scope** (one box per repo). Feature-level boxes deferred.\n- **Skill-orchestrates / agent-renders** split at `sites/box/box.yml`.\n- **Source priority:** chosen-brief → steering → README → conversation; inline prompts when nothing exists.\n- **Status pill + footer date+stage** signal \"envisioned vs shipping\".\n- **Auto-hooks** from `orchestrate` skill after `/spec:idea`, `/discovery:handoff`, `/spec:requirements` (fire-and-forget).\n\n## Reviewer verdicts\n\n- Spec — Approved (advisory tweaks applied: pinned skill-hash canonicalization, reconciled hook list, footer Stage-of-11 phrasing, stylesheet ownership, test-root flag).\n- Plan — Approved (5 issues addressed: orchestrate file location is `PHASES.md` not `SKILL.md`; `npm run test:scripts -- file` ignored args, switched to `node --test --import tsx`; PowerShell-unsafe `npx tsx -e` replaced with one-shot file; transient `_skill_hash` placeholder warning made explicit; agent color `lime` → `green`).\n\n## Verify gate\n\n`npm run verify` is green locally on this branch.\n\n## Out of scope (defers to implementation PR)\n\n- ADR-0017 itself.\n- `docs/product-box.md` methodology doc.\n- All code, agents, skills, slash commands, tests, sites/box/ artifacts.\n- Index updates (README, MEMORY, CLAUDE, sink).\n\nThe plan's Chunk 1 starts the implementation by creating `feat/product-box` worktree and filing ADR-0017 + methodology doc.\n\n## Test plan\n\n- [ ] Verify `docs/superpowers/specs/2026-05-01-product-box-design.md` renders cleanly on GitHub.\n- [ ] Verify `docs/superpowers/plans/2026-05-01-product-box.md` renders cleanly on GitHub (large file).\n- [ ] Confirm tracking issue #145 references this PR.\n- [ ] After merge: implementer creates `feat/product-box` worktree from updated `main` and follows Chunk 1 starting at Task 1.2.\n\nCloses nothing on its own. Implementation work tracked in #145.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/144/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4211706684,
      "node_id": "PRR_kwDOSNUxQM77CYs8",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `77e10e3dda`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#pullrequestreview-4211706684",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/144#pullrequestreview-4211706684"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144"
        }
      },
      "submitted_at": "2026-05-01T15:04:58Z",
      "commit_id": "77e10e3dda6808446d94ac7c79dc6aaa490af21e"
    },
    {
      "id": 4211743805,
      "node_id": "PRR_kwDOSNUxQM77Chw9",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `593c2f7aa9`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#pullrequestreview-4211743805",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/144#pullrequestreview-4211743805"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144"
        }
      },
      "submitted_at": "2026-05-01T15:11:57Z",
      "commit_id": "593c2f7aa99668b8c6410953333475f926fe0e81"
    },
    {
      "id": 4211780626,
      "node_id": "PRR_kwDOSNUxQM77CqwS",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `3d781bd734`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#pullrequestreview-4211780626",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/144#pullrequestreview-4211780626"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144"
        }
      },
      "submitted_at": "2026-05-01T15:17:34Z",
      "commit_id": "3d781bd734bd49ccec53256cd9d3b3a085c0eba0"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173703780",
      "pull_request_review_id": 4211706684,
      "id": 3173703780,
      "node_id": "PRRC_kwDOSNUxQM69KuBk",
      "diff_hunk": "@@ -0,0 +1,2361 @@\n+# Product Box Implementation Plan\n+\n+> **For agentic workers:** REQUIRED: Use `superpowers:subagent-driven-development` (if subagents available) or `superpowers:executing-plans` to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.\n+\n+**Goal:** Add a `product-box` feature to the Specorator template — a stage-aware, public visualization of the envisioned product that pairs with the existing product page through a marker-slot contract.\n+\n+**Architecture:** A skill orchestrates content (source resolution, user prompts, `box.yml` cache); a dedicated agent renders content (HTML, CSS, SVG, slot injection). The seam between them is a single typed YAML file. Verify-gate enforces schema, brand tokens, slot-marker integrity, and asset references.\n+\n+**Tech Stack:** TypeScript via `tsx`, `node:test` for unit tests, the existing `yaml` package for parsing, plain HTML/CSS for the output, the existing GitHub Pages workflow for deploy.\n+\n+**Note on test execution:** The repo's `npm run test:scripts` discovers all `tests/scripts/**/*.test.ts` and runs them; trailing path arguments are ignored. To run a single test file during TDD, call the runner directly:\n+\n+```bash\n+node --test --import tsx tests/scripts/product-box/<file>.test.ts\n+```\n+\n+Use `npm run test:scripts` for the full suite (verify-gate equivalent).\n+\n+**Spec source of truth:** [`docs/superpowers/specs/2026-05-01-product-box-design.md`](../specs/2026-05-01-product-box-design.md).\n+\n+---\n+\n+## File Structure\n+\n+### New files\n+\n+```\n+.claude/skills/product-box/SKILL.md                orchestrator skill\n+.claude/skills/product-box/README.md               folder entry doc\n+.claude/agents/product-box-designer.md             renderer agent\n+.claude/commands/product/box.md                    slash /product:box\n+sites/box/box.yml                                  canonical content cache (sample)\n+sites/box/index.html                               standalone box page\n+sites/box/styles.css                               box-page styles (lifts brand tokens)\n+sites/box/og-card.svg                              static social-share image\n+sites/box/README.md                                folder entry doc\n+docs/product-box.md                                methodology doc\n+docs/adr/0017-add-product-box-feature.md           ADR\n+\n+scripts/lib/product-box/types.ts                   TypeScript types for box.yml\n+scripts/lib/product-box/validate.ts                schema validator\n+scripts/lib/product-box/skill-hash.ts              canonical sha256 over content fields\n+scripts/lib/product-box/derive-status.ts           status derivation rule\n+scripts/lib/product-box/derive-stage.ts            stage derivation rule\n+scripts/lib/product-box/resolve-sources.ts         priority-chain source resolver\n+scripts/lib/product-box/render.ts                  pure renderer (yaml -> html/css/svg)\n+scripts/lib/product-box/inject-slot.ts             product-page slot injector\n+scripts/check-product-box.ts                       verify-gate check (schema, slots, tokens, refs)\n+\n+tests/scripts/product-box/validate.test.ts\n+tests/scripts/product-box/skill-hash.test.ts\n+tests/scripts/product-box/derive-status.test.ts\n+tests/scripts/product-box/derive-stage.test.ts\n+tests/scripts/product-box/resolve-sources.test.ts\n+tests/scripts/product-box/render.test.ts\n+tests/scripts/product-box/inject-slot.test.ts\n+tests/scripts/product-box/check-product-box.test.ts\n+tests/scripts/product-box/fixtures/*.yml\n+tests/scripts/product-box/snapshots/*.html\n+tests/scripts/product-box/README.md\n+```\n+\n+### Modified files\n+\n+```\n+sites/index.html                                    + slot markers, + card stylesheet link\n+sites/styles.css                                    + .product-box-card and .status-pill variants\n+.claude/agents/product-page-designer.md             + slot-ownership note\n+.claude/skills/product-page/SKILL.md                + slot-preservation rule\n+.claude/skills/orchestrate/SKILL.md                 + auto-hook calls\n+README.md                                           + skill row\n+.claude/memory/MEMORY.md                            + index entry\n+CLAUDE.md                                           + table row if surfaced\n+docs/sink.md                                        + sites/box/ + box.yml destinations\n+scripts/lib/tasks.ts                                + check:product-box entry\n+package.json                                        + check:product-box npm script\n+```\n+\n+---\n+\n+## Chunk 1: Foundation — branch, ADR, methodology doc\n+\n+### Task 1.1: Create topic branch via worktree\n+\n+**Files:**\n+- New: `.worktrees/product-box/` (worktree path)\n+\n+- [ ] **Step 1: Create the worktree and branch**\n+\n+```bash\n+cd D:/Projects/agentic-workflow",
      "path": "docs/superpowers/plans/2026-05-01-product-box.md",
      "commit_id": "77e10e3dda6808446d94ac7c79dc6aaa490af21e",
      "original_commit_id": "77e10e3dda6808446d94ac7c79dc6aaa490af21e",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove machine-specific path from worktree setup**\n\nThe first execution step hardcodes `cd D:/Projects/agentic-workflow`, which will fail for anyone not using that exact Windows path and blocks the plan before branch creation. Since this plan is repo documentation intended for broad reuse, the command should be path-agnostic (for example, assume the user is already at repo root or use a placeholder path).\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T15:04:58Z",
      "updated_at": "2026-05-01T15:04:58Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173703780",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173703780"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173703780"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173703780/reactions",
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
      "original_line": 91,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 91,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173703782",
      "pull_request_review_id": 4211706684,
      "id": 3173703782,
      "node_id": "PRRC_kwDOSNUxQM69KuBm",
      "diff_hunk": "@@ -0,0 +1,2361 @@\n+# Product Box Implementation Plan\n+\n+> **For agentic workers:** REQUIRED: Use `superpowers:subagent-driven-development` (if subagents available) or `superpowers:executing-plans` to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.\n+\n+**Goal:** Add a `product-box` feature to the Specorator template — a stage-aware, public visualization of the envisioned product that pairs with the existing product page through a marker-slot contract.\n+\n+**Architecture:** A skill orchestrates content (source resolution, user prompts, `box.yml` cache); a dedicated agent renders content (HTML, CSS, SVG, slot injection). The seam between them is a single typed YAML file. Verify-gate enforces schema, brand tokens, slot-marker integrity, and asset references.\n+\n+**Tech Stack:** TypeScript via `tsx`, `node:test` for unit tests, the existing `yaml` package for parsing, plain HTML/CSS for the output, the existing GitHub Pages workflow for deploy.\n+\n+**Note on test execution:** The repo's `npm run test:scripts` discovers all `tests/scripts/**/*.test.ts` and runs them; trailing path arguments are ignored. To run a single test file during TDD, call the runner directly:\n+\n+```bash\n+node --test --import tsx tests/scripts/product-box/<file>.test.ts\n+```\n+\n+Use `npm run test:scripts` for the full suite (verify-gate equivalent).\n+\n+**Spec source of truth:** [`docs/superpowers/specs/2026-05-01-product-box-design.md`](../specs/2026-05-01-product-box-design.md).\n+\n+---\n+\n+## File Structure\n+\n+### New files\n+\n+```\n+.claude/skills/product-box/SKILL.md                orchestrator skill\n+.claude/skills/product-box/README.md               folder entry doc\n+.claude/agents/product-box-designer.md             renderer agent\n+.claude/commands/product/box.md                    slash /product:box\n+sites/box/box.yml                                  canonical content cache (sample)\n+sites/box/index.html                               standalone box page\n+sites/box/styles.css                               box-page styles (lifts brand tokens)\n+sites/box/og-card.svg                              static social-share image\n+sites/box/README.md                                folder entry doc\n+docs/product-box.md                                methodology doc\n+docs/adr/0017-add-product-box-feature.md           ADR\n+\n+scripts/lib/product-box/types.ts                   TypeScript types for box.yml\n+scripts/lib/product-box/validate.ts                schema validator\n+scripts/lib/product-box/skill-hash.ts              canonical sha256 over content fields\n+scripts/lib/product-box/derive-status.ts           status derivation rule\n+scripts/lib/product-box/derive-stage.ts            stage derivation rule\n+scripts/lib/product-box/resolve-sources.ts         priority-chain source resolver\n+scripts/lib/product-box/render.ts                  pure renderer (yaml -> html/css/svg)\n+scripts/lib/product-box/inject-slot.ts             product-page slot injector\n+scripts/check-product-box.ts                       verify-gate check (schema, slots, tokens, refs)\n+\n+tests/scripts/product-box/validate.test.ts\n+tests/scripts/product-box/skill-hash.test.ts\n+tests/scripts/product-box/derive-status.test.ts\n+tests/scripts/product-box/derive-stage.test.ts\n+tests/scripts/product-box/resolve-sources.test.ts\n+tests/scripts/product-box/render.test.ts\n+tests/scripts/product-box/inject-slot.test.ts\n+tests/scripts/product-box/check-product-box.test.ts\n+tests/scripts/product-box/fixtures/*.yml\n+tests/scripts/product-box/snapshots/*.html\n+tests/scripts/product-box/README.md\n+```\n+\n+### Modified files\n+\n+```\n+sites/index.html                                    + slot markers, + card stylesheet link\n+sites/styles.css                                    + .product-box-card and .status-pill variants\n+.claude/agents/product-page-designer.md             + slot-ownership note\n+.claude/skills/product-page/SKILL.md                + slot-preservation rule\n+.claude/skills/orchestrate/SKILL.md                 + auto-hook calls\n+README.md                                           + skill row\n+.claude/memory/MEMORY.md                            + index entry\n+CLAUDE.md                                           + table row if surfaced\n+docs/sink.md                                        + sites/box/ + box.yml destinations\n+scripts/lib/tasks.ts                                + check:product-box entry\n+package.json                                        + check:product-box npm script\n+```\n+\n+---\n+\n+## Chunk 1: Foundation — branch, ADR, methodology doc\n+\n+### Task 1.1: Create topic branch via worktree\n+\n+**Files:**\n+- New: `.worktrees/product-box/` (worktree path)\n+\n+- [ ] **Step 1: Create the worktree and branch**\n+\n+```bash\n+cd D:/Projects/agentic-workflow\n+git worktree add -b feat/product-box .worktrees/product-box main\n+cd .worktrees/product-box\n+```\n+\n+Expected: `Preparing worktree (new branch 'feat/product-box')` followed by checkout output.\n+\n+- [ ] **Step 2: Confirm branch and clean state**\n+\n+```bash\n+git status\n+git rev-parse --abbrev-ref HEAD\n+```\n+\n+Expected: `On branch feat/product-box`, clean tree.\n+\n+- [ ] **Step 3: Move spec and plan files from main into this branch**\n+\n+Both files were written on main but never committed there. Copy them into the worktree, then revert them on main.\n+\n+```bash\n+mkdir -p docs/superpowers/specs docs/superpowers/plans\n+cp ../../docs/superpowers/specs/2026-05-01-product-box-design.md docs/superpowers/specs/\n+cp ../../docs/superpowers/plans/2026-05-01-product-box.md docs/superpowers/plans/\n+```\n+\n+- [ ] **Step 4: Commit spec and plan files**\n+\n+```bash\n+git add docs/superpowers/specs/2026-05-01-product-box-design.md \\\n+        docs/superpowers/plans/2026-05-01-product-box.md\n+git commit -m \"docs(product-box): add design spec and implementation plan\"\n+```\n+\n+- [ ] **Step 5: Clean up main**\n+\n+```bash\n+cd ../../\n+git restore docs/superpowers/specs/2026-05-01-product-box-design.md\n+git restore docs/superpowers/plans/2026-05-01-product-box.md\n+cd .worktrees/product-box\n+```\n+\n+Expected: spec and plan removed from main working tree (preserved on `feat/product-box`).\n+\n+### Task 1.2: File ADR-0017\n+\n+**Files:**\n+- Create: `docs/adr/0017-add-product-box-feature.md`\n+\n+- [ ] **Step 1: Run the new-adr skill or copy the template**\n+\n+```bash\n+cp templates/adr-template.md docs/adr/0017-add-product-box-feature.md\n+```\n+\n+- [ ] **Step 2: Fill ADR content**\n+\n+Replace the template body with:\n+\n+```markdown\n+---\n+id: ADR-0017\n+title: Add product-box feature for early-stage envisioned-product visualization\n+status: accepted\n+date: 2026-05-01\n+deciders:\n+  - Specorator maintainer\n+consulted:\n+  - product-page-designer agent (slot contract)\n+informed:\n+  - orchestrate skill (auto-hooks)\n+supersedes: []\n+superseded-by: []\n+tags: [product-page, visualization, agent, skill]\n+---\n+\n+# ADR-0017 — Add product-box feature for early-stage envisioned-product visualization\n+\n+## Status\n+\n+Accepted\n+\n+## Context\n+\n+The Specorator template ships a `product-page` skill and `product-page-designer` agent that maintain `sites/index.html` for shipped or shipping products. The page must be grounded in repository artifacts; aspirational copy is forbidden.\n+\n+This leaves a gap. Between \"raw idea\" and \"shipped product\" — Stages 1 through 7 — there is no public visualization of what the team is building. Stakeholders, contributors, and the team itself benefit from seeing an envisioned product as soon as a brief, steering doc, or even just a conversation exists.\n+\n+A second artifact is needed: one that is intentionally aspirational (\"envisioned\"), kept clearly distinct from the grounded product page, evolves through the lifecycle stages, and coexists cleanly with the product page when both are present.\n+\n+## Decision\n+\n+We add a `product-box` feature: a stage-aware, public, deployable visualization of the envisioned product, paired with the existing product page through a marker-slot contract.\n+\n+Components:\n+\n+- New skill `.claude/skills/product-box/` (content orchestration: source priority, user prompts, `box.yml` cache).\n+- New agent `.claude/agents/product-box-designer.md` (rendering: HTML, CSS, SVG, slot injection).\n+- New slash command `.claude/commands/product/box.md`.\n+- Project-level scope (one box per repo). Feature-level boxes are explicitly deferred.\n+- Standalone page at `sites/box/index.html` (CSS-only 3D box with three faces).\n+- Embeddable card injected into `sites/index.html` between paired markers `<!-- product-box-embed:start -->` / `<!-- product-box-embed:end -->`.\n+- Skill-orchestrates / agent-renders split with `sites/box/box.yml` as the typed seam.\n+- Source priority chain: `chosen-brief.md` → `docs/steering/product.md` → `README.md` → conversation. Fresh repo with nothing → skill prompts user inline.\n+- Status derivation: `release-notes.md` → `shipping`; `requirements.md` → `spec'd`; `chosen-brief.md` → `envisioned`; only `idea.md` or nothing → `concept`.\n+- Auto-hook policy: orchestrate skill calls `/product:box` after `/spec:idea`, `/discovery:handoff`, `/spec:requirements`. Fire-and-forget; failure logs warning, never blocks the originating stage.\n+\n+## Considered options\n+\n+### Option A — Reuse `product-page-designer` agent\n+\n+Pros: fewer files, one agent to teach.\n+Cons: conflates two content rules (grounded vs envisioned). The grounded contract on the product page is load-bearing; relaxing it for the box risks erosion.\n+\n+### Option B — Skill-orchestrates / agent-renders, dedicated agent (chosen)\n+\n+Pros: clean content / render seam at `box.yml`; user can edit yaml directly without reinvoking the agent; renderer is a pure function and snapshot-testable; symmetric with existing product-page pattern.\n+Cons: one extra file (`box.yml`), slightly more conceptual surface.\n+\n+### Option C — Auto-evolving artifact, no dedicated agent\n+\n+Pros: lightest. Box always current.\n+Cons: no agent judgment for tone or brand voice; hard to extend; contradicts existing convention of one narrow agent per concern.\n+\n+## Consequences\n+\n+### Positive\n+\n+- Adopters get a public, deployable visualization of their envisioned product as soon as a brief exists.\n+- Box and product page coexist through a stable contract; neither blocks the other.\n+- `box.yml` is human-editable; the workflow does not require running an agent for small copy tweaks.\n+- The content / render split keeps the renderer unit-testable.\n+\n+### Negative\n+\n+- One additional skill, agent, slash command, ADR, and methodology doc to learn.\n+- A second artifact under `sites/` doubles the surface for brand-token drift; mitigated by the verify-gate token check.\n+\n+### Neutral\n+\n+- Project-level scope only. If feature-level boxes are needed later, that warrants a follow-up ADR.\n+\n+## Compliance\n+\n+- New verify-gate check `scripts/check-product-box.ts` enforces `box.yml` schema, slot-marker integrity, brand-token usage, and asset reference resolution.\n+- New unit tests under `tests/scripts/product-box/` cover the renderer (snapshot tests), source resolution, status derivation, and slot injection.\n+- Manual one-shot before merge: open `sites/box/index.html`, eyeball at three viewport widths, toggle `prefers-reduced-motion`, confirm `og-card.svg` renders standalone.\n+\n+## References\n+\n+- Spec: `docs/superpowers/specs/2026-05-01-product-box-design.md`.\n+- Plan: `docs/superpowers/plans/2026-05-01-product-box.md`.\n+- Related: ADR-0016 (design system as skill), `.claude/skills/product-page/SKILL.md`, `.claude/agents/product-page-designer.md`.\n+\n+---\n+\n+> **ADR bodies are immutable.** To change a decision, supersede it with a new ADR; only the predecessor's `status` and `superseded-by` pointer fields may be updated.\n+```\n+\n+- [ ] **Step 3: Update ADR index**\n+\n+```bash\n+npm run fix:adr-index\n+```\n+\n+Expected: `docs/adr/README.md` regenerated with ADR-0017 entry.\n+\n+- [ ] **Step 4: Verify ADR check passes**\n+\n+```bash\n+npm run check:adr-index\n+```\n+\n+Expected: exit 0, no output errors.\n+\n+- [ ] **Step 5: Commit**\n+\n+```bash\n+git add docs/adr/0017-add-product-box-feature.md docs/adr/README.md\n+git commit -m \"docs(adr): file ADR-0017 for product-box feature\"\n+```\n+\n+### Task 1.3: Write methodology doc\n+\n+**Files:**\n+- Create: `docs/product-box.md`\n+\n+- [ ] **Step 1: Write `docs/product-box.md`**\n+\n+Use this body verbatim (matches existing track-doc shape under `docs/`):\n+\n+```markdown\n+---\n+title: Product box\n+folder: docs\n+description: Stage-aware visualization of the envisioned product, paired with the public product page.\n+entry_point: false\n+---\n+\n+# Product box\n+\n+The **product box** is the early-stage visual companion to the public product page (`sites/index.html`). It exists to answer one question: *\"What is this team building?\"* — even before the product itself is shippable.\n+\n+## Where it sits\n+\n+| Stage | Box state | Page state |\n+|---|---|---|\n+| Pre-discovery | `Concept` (or absent) | absent |\n+| Post-`/discovery:handoff` | `Envisioned` | absent or stub |\n+| Post-`/spec:requirements` | `Spec'd` | grounded |\n+| Post-`/spec:release` | `Shipping` | grounded, hero-feature |\n+\n+The box is regenerable across stages. The page is grounded; the box is intentionally aspirational.\n+\n+## How to use it\n+\n+1. Run `/product:box` (or invoke the `product-box` skill conversationally).\n+2. The skill resolves content from this priority chain:\n+   1. `discovery/<slug>/chosen-brief.md`\n+   2. `docs/steering/product.md`\n+   3. `README.md`\n+   4. The current conversation.\n+   If none of these are present, the skill prompts you inline for four fields: name, tagline, three features, and target user.\n+3. The skill writes `sites/box/box.yml`. You can edit this file by hand; the skill preserves your edits on next regen and only refreshes metadata.\n+4. The skill dispatches the `product-box-designer` agent to render `sites/box/index.html`, `sites/box/styles.css`, and `sites/box/og-card.svg`, and to inject a card into the product page at the marker slot.\n+\n+## Coexistence with the product page\n+\n+When both artifacts exist, the product page hosts an embedded card between paired marker comments:\n+\n+```html\n+<!-- product-box-embed:start -->\n+…card markup…\n+<!-- product-box-embed:end -->\n+```\n+\n+The box agent owns this slot. The product-page agent must not strip or rewrite content between the markers; if the markers are absent, the box agent appends them once.\n+\n+## What the box deliberately leaves out\n+\n+- Pricing, integrations, customer logos, metrics, roadmap commitments — anything that would be a marketing claim. The box is concept-tier; it shows the *envisioned* product, not a sales page.\n+- Multi-product layouts. Project-level only.\n+- Build-step dependencies. The box is plain HTML/CSS, directly openable.\n+\n+## See also\n+\n+- ADR-0017 — `docs/adr/0017-add-product-box-feature.md`\n+- Spec — `docs/superpowers/specs/2026-05-01-product-box-design.md`\n+- Plan — `docs/superpowers/plans/2026-05-01-product-box.md`\n+- Skill — `.claude/skills/product-box/SKILL.md`\n+- Agent — `.claude/agents/product-box-designer.md`\n+```\n+\n+- [ ] **Step 2: Verify markdown links**\n+\n+```bash\n+npm run check:links -- docs/product-box.md\n+```\n+\n+Expected: exit 0.\n+\n+- [ ] **Step 3: Commit**\n+\n+```bash\n+git add docs/product-box.md\n+git commit -m \"docs(product-box): add methodology doc\"\n+```\n+\n+---\n+\n+## Chunk 2: Box.yml schema and content libs\n+\n+This chunk builds the typed seam between skill and agent. Pure functions, fully unit-testable. No I/O outside the resolver and integration test.\n+\n+### Task 2.1: Define types\n+\n+**Files:**\n+- Create: `scripts/lib/product-box/types.ts`\n+\n+- [ ] **Step 1: Write the failing test**\n+\n+`tests/scripts/product-box/validate.test.ts`:\n+\n+```typescript\n+import { test } from \"node:test\";\n+import assert from \"node:assert/strict\";\n+import { validateBoxData } from \"../../../scripts/lib/product-box/validate.ts\";\n+\n+test(\"validateBoxData accepts a minimal valid object\", () => {\n+  const result = validateBoxData({\n+    name: \"Specorator\",\n+    tagline: \"Specs first, code second.\",\n+    features: [\"a.\", \"b.\", \"c.\"],\n+    target_user: \"Engineering teams.\",\n+  });\n+  assert.equal(result.ok, true);\n+});\n+\n+test(\"validateBoxData rejects missing name\", () => {\n+  const result = validateBoxData({\n+    tagline: \"x.\",\n+    features: [\"a.\"],\n+    target_user: \"u.\",\n+  });\n+  assert.equal(result.ok, false);\n+  if (!result.ok) assert.match(result.errors.join(\"\\n\"), /name/);\n+});\n+\n+test(\"validateBoxData rejects features count > 3\", () => {\n+  const result = validateBoxData({\n+    name: \"x\",\n+    tagline: \"x.\",\n+    features: [\"a.\", \"b.\", \"c.\", \"d.\"],\n+    target_user: \"u.\",\n+  });\n+  assert.equal(result.ok, false);\n+  if (!result.ok) assert.match(result.errors.join(\"\\n\"), /features/);\n+});\n+\n+test(\"validateBoxData rejects empty features list\", () => {\n+  const result = validateBoxData({\n+    name: \"x\",\n+    tagline: \"x.\",\n+    features: [],\n+    target_user: \"u.\",\n+  });\n+  assert.equal(result.ok, false);\n+});\n+\n+test(\"validateBoxData rejects tagline > 80 chars\", () => {\n+  const result = validateBoxData({\n+    name: \"x\",\n+    tagline: \"x\".repeat(81),\n+    features: [\"a.\"],\n+    target_user: \"u.\",\n+  });\n+  assert.equal(result.ok, false);\n+});\n+\n+test(\"validateBoxData rejects emoji in fields\", () => {\n+  const result = validateBoxData({\n+    name: \"Specorator 🚀\",\n+    tagline: \"x.\",\n+    features: [\"a.\"],\n+    target_user: \"u.\",\n+  });\n+  assert.equal(result.ok, false);\n+});\n+```\n+\n+- [ ] **Step 2: Run the failing test**\n+\n+```bash\n+npm run test:scripts -- tests/scripts/product-box/validate.test.ts",
      "path": "docs/superpowers/plans/2026-05-01-product-box.md",
      "commit_id": "77e10e3dda6808446d94ac7c79dc6aaa490af21e",
      "original_commit_id": "77e10e3dda6808446d94ac7c79dc6aaa490af21e",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use the direct Node test runner for single-test TDD steps**\n\nThis step claims to run one test file, but `npm run test:scripts -- ...` does not pass file filters in this repo (`scripts/test-scripts.ts` always discovers and runs all `tests/scripts/**/*.test.ts`). That means the plan’s TDD checkpoints can fail because of unrelated tests and are much slower than intended; the command should use `node --test --import tsx <file>` as noted at the top of the plan.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T15:04:58Z",
      "updated_at": "2026-05-01T15:04:58Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173703782",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173703782"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173703782"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173703782/reactions",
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
      "original_line": 445,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 445,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173731374",
      "pull_request_review_id": 4211743805,
      "id": 3173731374,
      "node_id": "PRRC_kwDOSNUxQM69K0wu",
      "diff_hunk": "@@ -0,0 +1,282 @@\n+# Product Box — Design\n+\n+**Status:** Draft for review.\n+**Date:** 2026-05-01.\n+**Author:** Brainstorming session, Specorator template repo.\n+**Related ADR:** `docs/adr/0017-add-product-box-feature.md` (to be filed alongside implementation).\n+**Pairs with:** [`product-page` skill](../../../.claude/skills/product-page/SKILL.md), [`product-page-designer` agent](../../../.claude/agents/product-page-designer.md).\n+\n+---\n+\n+## 1. Purpose\n+\n+Specorator already maintains a public **product page** (`sites/index.html`) that explains a shipped or shipping product. Earlier in a project's life — between \"raw idea\" and \"shippable thing\" — there is no grounded product to describe, but stakeholders, contributors, and the team itself benefit from seeing **what the envisioned product looks like**.\n+\n+The **product box** fills that gap. It is the early-stage visual companion to the product page: a literal \"back-of-the-box\" visualization of the envisioned product, generated as soon as the team has an idea or a chosen brief. It is intentionally aspirational; the product page remains grounded.\n+\n+Both artifacts coexist: the box stands alone at `/box/`, and the product page (when present) embeds a compact card that links to it.\n+\n+## 2. Goals\n+\n+- Produce a public, deployable visualization of the envisioned product as soon as a brief, steering doc, or even just a conversation exists.\n+- Evolve the visualization through the Specorator lifecycle stages without manual rewrites.\n+- Let an adopter understand the product at a glance without reading the full README.\n+- Cooperate with `product-page` cleanly: one source of truth for envisioned content, embedded in the grounded product page through a stable contract.\n+\n+## 3. Non-goals\n+\n+- Replacing or competing with `product-page`. The box is concept-tier; the page is shipped-tier.\n+- Pixel-perfect 3D photorealistic packaging renders. CSS-only is sufficient.\n+- Multi-product or multi-feature boxes in one repo. Project-level only.\n+- Cross-browser matrix beyond modern evergreen.\n+- Visual regression testing.\n+\n+## 4. Architecture\n+\n+### 4.1 Component map\n+\n+```\n+.claude/skills/product-box/SKILL.md         orchestrator: source resolution, prompts user, writes box.yml\n+.claude/agents/product-box-designer.md      renderer: reads box.yml, emits HTML/CSS/SVG, fills product-page slot\n+.claude/commands/product/box.md             slash /product:box -> invokes the skill\n+sites/box/box.yml                           canonical content cache (human-editable)\n+sites/box/index.html                        standalone product-box page (3D hero box)\n+sites/box/styles.css                        box-specific styles (lifts specorator-design tokens)\n+sites/box/og-card.svg                       static SVG mirror of the box front face for og:image\n+sites/index.html                            product page; gets <!-- product-box-embed --> slot + card link\n+docs/product-box.md                         methodology doc\n+docs/adr/0017-add-product-box-feature.md    decision record\n+```\n+\n+### 4.2 Skill-orchestrates / agent-renders split\n+\n+The skill owns content: it decides where data comes from, talks to the user when sources are missing, and writes `box.yml`. The agent owns rendering: given `box.yml`, it produces HTML, CSS, and SVG, and injects the embeddable card into `sites/index.html`. This separation makes the rendering step deterministic (a pure function of `box.yml`) and lets users edit `box.yml` directly without re-invoking the agent.\n+\n+### 4.3 Trigger paths\n+\n+1. **Slash command** — user runs `/product:box`. Invokes the skill.\n+2. **Natural-language skill trigger** — phrases like \"draft the box\", \"visualize this idea\", \"show the envisioned product\".\n+3. **Auto-hook from `orchestrate`** — fires after `/spec:idea`, `/discovery:handoff`, `/spec:requirements`. Fire-and-forget; failure logs warning, never blocks the originating stage.\n+\n+### 4.4 End-to-end flow\n+\n+```\n+trigger\n+  -> skill: resolve sources (chosen-brief.md > steering/product.md > README.md > conversation)\n+  -> skill: if no sources, prompt user inline for 4 fields\n+  -> skill: write/refresh sites/box/box.yml (preserves manual edits, refreshes metadata)\n+  -> skill: dispatch product-box-designer agent\n+  -> agent: invoke specorator-design skill (brand tokens)\n+  -> agent: render sites/box/index.html, sites/box/styles.css, sites/box/og-card.svg\n+  -> agent: inject card HTML into sites/index.html between markers (idempotent)\n+  -> verify gate: schema, marker integrity, token usage, asset references\n+  -> commit, deploy via existing pages.yml\n+```\n+\n+### 4.5 Brand dependency\n+\n+The agent invokes the `specorator-design` skill before any HTML or CSS write. All colors, typography, radii, and shadows come from `colors_and_type.css` tokens (`var(--ink)`, `var(--paper)`, `var(--accent)`, `var(--highlighter)`, …). No invented tokens. If a needed token is missing, propose adding it to `colors_and_type.css` in a separate PR before using it. The non-negotiable brand rules (no emoji, no icons in product surfaces, cream paper not white, sentence-case headlines, lane coding) apply.\n+\n+## 5. Data: `box.yml`\n+\n+```yaml\n+# sites/box/box.yml\n+name: Specorator\n+tagline: Specs first, code second.\n+features:\n+  - Humans decide what; specialist agents handle how.\n+  - Every decision traceable across 11 stages.\n+  - Open-source template, MIT licensed.\n+target_user: Engineering teams shipping AI-assisted features.\n+\n+# auto-managed metadata (skill writes; user may edit but skill is source of truth on next run)\n+status: envisioned   # concept | envisioned | spec'd | shipping\n+stage: 3             # specorator stage 1-11, or 0 for pre-discovery\n+sources:             # what skill read to fill content fields\n+  - docs/steering/product.md\n+  - README.md\n+generated_at: 2026-05-01\n+_skill_hash: <sha256 of name+tagline+features+target_user>\n+```\n+\n+### 5.1 Field rules\n+\n+- **`name`** — string, required.\n+- **`tagline`** — string, required, ≤ 80 characters (sentence-case, ends with period per brand rule).\n+- **`features`** — list of 1 to 3 strings, required. Hard cap at 3 enforced by validator.\n+- **`target_user`** — string, required.\n+- **`status`** — derived: `release-notes.md` present → `shipping`; `requirements.md` present → `spec'd`; `chosen-brief.md` present → `envisioned`; only `idea.md` or nothing → `concept`.\n+- **`stage`** — derived from latest `specs/*/workflow-state.md` if any feature is active, else `0`.\n+- **`sources`** — list of file paths, recorded for footer provenance.\n+- **`generated_at`** — ISO date, rewritten on every regen.\n+- **`_skill_hash`** — sha256 over the YAML-canonical serialization of `{name, tagline, features, target_user}` with sorted top-level keys, list elements preserved in order, UTF-8 encoded, no trailing newline. Used to detect manual edits.\n+\n+### 5.2 Manual-edit preservation\n+\n+On regen, the skill computes the hash of the four content fields and compares to `_skill_hash`. Mismatch means a human edited the file. Behavior: keep content fields verbatim, refresh `status` / `stage` / `sources` / `generated_at` / `_skill_hash`. Commit body notes `preserved manual edits to box.yml`.\n+\n+### 5.3 Validation\n+\n+Schema check at skill exit:\n+- All required fields present.\n+- `features` length 1-3.\n+- `tagline` ≤ 80 characters.\n+- Tokens / brand: no `<img>` references, no emoji in fields.\n+\n+Failure → skill prompts user for the failing field, retries.\n+\n+## 6. Rendering\n+\n+### 6.1 Standalone page (`sites/box/index.html`)\n+\n+- **Hero:** CSS-only 3D box, `transform: perspective(...) rotateX rotateY`. Three visible faces.\n+  - **Front face:** product `name` (large), `tagline` (medium), `status` pill top-right.\n+  - **Top face:** `target_user`, stage marker (`Stage 3 of 11`).\n+  - **Side face:** 3 feature bullets.\n+- **Footer:** `Generated 2026-05-01 from docs/steering/product.md, README.md. Stage 3 of 11.` When `stage` is `0`, footer reads `Pre-discovery.` instead.\n+- **Header:** minimal nav. Link back to `/` (product page) when `sites/index.html` exists. Link to repo.\n+- **Meta tags:** `og:image` points to `sites/box/og-card.svg`; `og:title` = name; `og:description` = tagline.\n+- **Accessibility:**\n+  - 3D box wrapper has `aria-label=\"Product visualization of <name>\"`.\n+  - Face content is real DOM (not `background-image`); screen readers and crawlers see content.\n+  - `@media (prefers-reduced-motion: reduce)` disables `transform`, falls back to flat layout.\n+  - All face text meets WCAG AA contrast against face background.\n+  - Card link in product page is keyboard-focusable with visible focus ring.\n+\n+### 6.2 Embeddable card (in product page)\n+\n+Plain rectangular card, ~320 px wide, no 3D, brand frame. Shows `name`, `tagline`, `status` pill, link `View product box →` to `/box/`.\n+\n+```html\n+<!-- product-box-embed:start -->\n+<a class=\"product-box-card\" href=\"box/\" aria-label=\"View product box for Specorator\">\n+  <span class=\"status-pill status-envisioned\">Envisioned</span>\n+  <h3>Specorator</h3>\n+  <p>Specs first, code second.</p>\n+  <span class=\"card-cta\">View product box →</span>\n+</a>\n+<!-- product-box-embed:end -->\n+```\n+\n+### 6.3 og-card SVG\n+\n+Static SVG mirror of the front face: name, tagline, status pill. No 3D. Sized 1200 × 630 for social previews. Generated by the agent in the same pass; no headless browser required.\n+\n+### 6.4 Slot injection rules\n+\n+- Agent searches `sites/index.html` for paired markers `<!-- product-box-embed:start -->` and `<!-- product-box-embed:end -->`.\n+- Both present → replace everything between them. Idempotent.\n+- Both absent → append the start marker, card, and end marker after the `<main>` opening tag (or after the `<header>` if no `<main>`). Report the change explicitly in the PR summary.\n+- Start present without end (or vice versa) → refuse to write, surface error to user. Do not silently corrupt.\n+- The card itself links to `box/`; styles live in `sites/box/styles.css`, which `sites/index.html` `<link>`s.\n+\n+### 6.5 Stylesheet ownership\n+\n+Card styles ride with the product page → live in the root `sites/styles.css`. Standalone-box-page styles ride with `/box/` → live in `sites/box/styles.css`. The renderer never adds card styles to the box stylesheet or vice versa.\n+\n+### 6.6 No invented tokens\n+\n+Renderer outputs only colors / type / radii / shadows present in `colors_and_type.css`. CI enforces by parsing `var(--…)` keys against the canonical token list.\n+\n+## 7. Error handling and edge cases\n+\n+| Case | Behavior |\n+|---|---|\n+| All sources missing, no conversation context | Skill prompts user inline for 4 fields. User can abort cleanly; no `box.yml` written. |\n+| Multiple sources present | Highest-priority source wins. Lower ones recorded as `additional_sources` and shown in the footer. |\n+| Source file unreadable / malformed | Skill warns, falls through to next priority, records skip reason in commit body. |\n+| User edited `box.yml` | Content fields preserved verbatim; metadata refreshed. Commit body notes preservation. |\n+| Product-page slot markers missing | Agent appends slot after `<main>` opening tag; PR summary states the addition. |\n+| Product-page slot malformed (one marker missing) | Agent refuses to write; surfaces error to user. |\n+| Product page absent entirely | Box page deploys solo; commit body notes `product-page not present — box standalone`. Slot added on next regen once page exists. |\n+| Status downgrade (e.g. `requirements.md` deleted) | Status derives from current state; downgrade reflected; commit body explains. |\n+| Working tree dirty in `sites/` during auto-hook | Agent refuses; asks user to commit or stash first. |\n+| Auto-hook failure | Logs warning; never blocks the originating stage. User can re-run `/product:box` manually. |\n+\n+## 8. Verify-gate additions\n+\n+The existing verify gate adds:\n+\n+- **`box.yml` schema lint** — yaml parse, required fields, `features` length 1-3, `tagline` ≤ 80, no emoji.\n+- **Slot-marker integrity** — `sites/index.html` has paired `product-box-embed:start`/`:end` markers (or neither).\n+- **Token usage** — `var(--…)` keys in `sites/box/styles.css` and any added card styles intersect the canonical token list. No invented tokens.\n+- **Asset reference resolution** — `og:image` and stylesheet paths in `sites/box/index.html` exist on disk.\n+\n+Runs on PRs that touch `sites/box/**`, `sites/index.html`, or `sites/styles.css`.\n+\n+## 9. Testing\n+\n+### 9.1 Unit-ish (renderer is pure)\n+\n+- Fixtures at `tests/product-box/fixtures/*.yml`, expected snapshots at `tests/product-box/snapshots/*.html`. `tests/product-box/` is a new test root; planning must confirm the repo's test runner / verify gate discovers it (add path to runner config if needed).",
      "path": "docs/superpowers/specs/2026-05-01-product-box-design.md",
      "commit_id": "593c2f7aa99668b8c6410953333475f926fe0e81",
      "original_commit_id": "593c2f7aa99668b8c6410953333475f926fe0e81",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Align product-box test paths with the active test runner**\n\nThis section defines `tests/product-box/` as the new test root, but the repository test harness currently discovers only `tests/scripts/**/*.test.ts` (`scripts/test-scripts.ts`). If implementers follow this spec literally, product-box tests can be placed outside the discovered tree and `npm run test:scripts`/verify will miss them unless the runner is also updated, which weakens the quality gate for the feature.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T15:11:57Z",
      "updated_at": "2026-05-01T15:11:57Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173731374",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173731374"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173731374"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173731374/reactions",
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
      "original_line": 211,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 211,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173731378",
      "pull_request_review_id": 4211743805,
      "id": 3173731378,
      "node_id": "PRRC_kwDOSNUxQM69K0wy",
      "diff_hunk": "@@ -0,0 +1,282 @@\n+# Product Box — Design\n+\n+**Status:** Draft for review.\n+**Date:** 2026-05-01.\n+**Author:** Brainstorming session, Specorator template repo.\n+**Related ADR:** `docs/adr/0017-add-product-box-feature.md` (to be filed alongside implementation).\n+**Pairs with:** [`product-page` skill](../../../.claude/skills/product-page/SKILL.md), [`product-page-designer` agent](../../../.claude/agents/product-page-designer.md).\n+\n+---\n+\n+## 1. Purpose\n+\n+Specorator already maintains a public **product page** (`sites/index.html`) that explains a shipped or shipping product. Earlier in a project's life — between \"raw idea\" and \"shippable thing\" — there is no grounded product to describe, but stakeholders, contributors, and the team itself benefit from seeing **what the envisioned product looks like**.\n+\n+The **product box** fills that gap. It is the early-stage visual companion to the product page: a literal \"back-of-the-box\" visualization of the envisioned product, generated as soon as the team has an idea or a chosen brief. It is intentionally aspirational; the product page remains grounded.\n+\n+Both artifacts coexist: the box stands alone at `/box/`, and the product page (when present) embeds a compact card that links to it.\n+\n+## 2. Goals\n+\n+- Produce a public, deployable visualization of the envisioned product as soon as a brief, steering doc, or even just a conversation exists.\n+- Evolve the visualization through the Specorator lifecycle stages without manual rewrites.\n+- Let an adopter understand the product at a glance without reading the full README.\n+- Cooperate with `product-page` cleanly: one source of truth for envisioned content, embedded in the grounded product page through a stable contract.\n+\n+## 3. Non-goals\n+\n+- Replacing or competing with `product-page`. The box is concept-tier; the page is shipped-tier.\n+- Pixel-perfect 3D photorealistic packaging renders. CSS-only is sufficient.\n+- Multi-product or multi-feature boxes in one repo. Project-level only.\n+- Cross-browser matrix beyond modern evergreen.\n+- Visual regression testing.\n+\n+## 4. Architecture\n+\n+### 4.1 Component map\n+\n+```\n+.claude/skills/product-box/SKILL.md         orchestrator: source resolution, prompts user, writes box.yml\n+.claude/agents/product-box-designer.md      renderer: reads box.yml, emits HTML/CSS/SVG, fills product-page slot\n+.claude/commands/product/box.md             slash /product:box -> invokes the skill\n+sites/box/box.yml                           canonical content cache (human-editable)\n+sites/box/index.html                        standalone product-box page (3D hero box)\n+sites/box/styles.css                        box-specific styles (lifts specorator-design tokens)\n+sites/box/og-card.svg                       static SVG mirror of the box front face for og:image\n+sites/index.html                            product page; gets <!-- product-box-embed --> slot + card link\n+docs/product-box.md                         methodology doc\n+docs/adr/0017-add-product-box-feature.md    decision record\n+```\n+\n+### 4.2 Skill-orchestrates / agent-renders split\n+\n+The skill owns content: it decides where data comes from, talks to the user when sources are missing, and writes `box.yml`. The agent owns rendering: given `box.yml`, it produces HTML, CSS, and SVG, and injects the embeddable card into `sites/index.html`. This separation makes the rendering step deterministic (a pure function of `box.yml`) and lets users edit `box.yml` directly without re-invoking the agent.\n+\n+### 4.3 Trigger paths\n+\n+1. **Slash command** — user runs `/product:box`. Invokes the skill.\n+2. **Natural-language skill trigger** — phrases like \"draft the box\", \"visualize this idea\", \"show the envisioned product\".\n+3. **Auto-hook from `orchestrate`** — fires after `/spec:idea`, `/discovery:handoff`, `/spec:requirements`. Fire-and-forget; failure logs warning, never blocks the originating stage.\n+\n+### 4.4 End-to-end flow\n+\n+```\n+trigger\n+  -> skill: resolve sources (chosen-brief.md > steering/product.md > README.md > conversation)\n+  -> skill: if no sources, prompt user inline for 4 fields\n+  -> skill: write/refresh sites/box/box.yml (preserves manual edits, refreshes metadata)\n+  -> skill: dispatch product-box-designer agent\n+  -> agent: invoke specorator-design skill (brand tokens)\n+  -> agent: render sites/box/index.html, sites/box/styles.css, sites/box/og-card.svg\n+  -> agent: inject card HTML into sites/index.html between markers (idempotent)\n+  -> verify gate: schema, marker integrity, token usage, asset references\n+  -> commit, deploy via existing pages.yml\n+```\n+\n+### 4.5 Brand dependency\n+\n+The agent invokes the `specorator-design` skill before any HTML or CSS write. All colors, typography, radii, and shadows come from `colors_and_type.css` tokens (`var(--ink)`, `var(--paper)`, `var(--accent)`, `var(--highlighter)`, …). No invented tokens. If a needed token is missing, propose adding it to `colors_and_type.css` in a separate PR before using it. The non-negotiable brand rules (no emoji, no icons in product surfaces, cream paper not white, sentence-case headlines, lane coding) apply.\n+\n+## 5. Data: `box.yml`\n+\n+```yaml\n+# sites/box/box.yml\n+name: Specorator\n+tagline: Specs first, code second.\n+features:\n+  - Humans decide what; specialist agents handle how.\n+  - Every decision traceable across 11 stages.\n+  - Open-source template, MIT licensed.\n+target_user: Engineering teams shipping AI-assisted features.\n+\n+# auto-managed metadata (skill writes; user may edit but skill is source of truth on next run)\n+status: envisioned   # concept | envisioned | spec'd | shipping\n+stage: 3             # specorator stage 1-11, or 0 for pre-discovery\n+sources:             # what skill read to fill content fields\n+  - docs/steering/product.md\n+  - README.md\n+generated_at: 2026-05-01\n+_skill_hash: <sha256 of name+tagline+features+target_user>\n+```\n+\n+### 5.1 Field rules\n+\n+- **`name`** — string, required.\n+- **`tagline`** — string, required, ≤ 80 characters (sentence-case, ends with period per brand rule).\n+- **`features`** — list of 1 to 3 strings, required. Hard cap at 3 enforced by validator.\n+- **`target_user`** — string, required.\n+- **`status`** — derived: `release-notes.md` present → `shipping`; `requirements.md` present → `spec'd`; `chosen-brief.md` present → `envisioned`; only `idea.md` or nothing → `concept`.\n+- **`stage`** — derived from latest `specs/*/workflow-state.md` if any feature is active, else `0`.\n+- **`sources`** — list of file paths, recorded for footer provenance.\n+- **`generated_at`** — ISO date, rewritten on every regen.\n+- **`_skill_hash`** — sha256 over the YAML-canonical serialization of `{name, tagline, features, target_user}` with sorted top-level keys, list elements preserved in order, UTF-8 encoded, no trailing newline. Used to detect manual edits.\n+\n+### 5.2 Manual-edit preservation\n+\n+On regen, the skill computes the hash of the four content fields and compares to `_skill_hash`. Mismatch means a human edited the file. Behavior: keep content fields verbatim, refresh `status` / `stage` / `sources` / `generated_at` / `_skill_hash`. Commit body notes `preserved manual edits to box.yml`.\n+\n+### 5.3 Validation\n+\n+Schema check at skill exit:\n+- All required fields present.\n+- `features` length 1-3.\n+- `tagline` ≤ 80 characters.\n+- Tokens / brand: no `<img>` references, no emoji in fields.\n+\n+Failure → skill prompts user for the failing field, retries.\n+\n+## 6. Rendering\n+\n+### 6.1 Standalone page (`sites/box/index.html`)\n+\n+- **Hero:** CSS-only 3D box, `transform: perspective(...) rotateX rotateY`. Three visible faces.\n+  - **Front face:** product `name` (large), `tagline` (medium), `status` pill top-right.\n+  - **Top face:** `target_user`, stage marker (`Stage 3 of 11`).\n+  - **Side face:** 3 feature bullets.\n+- **Footer:** `Generated 2026-05-01 from docs/steering/product.md, README.md. Stage 3 of 11.` When `stage` is `0`, footer reads `Pre-discovery.` instead.\n+- **Header:** minimal nav. Link back to `/` (product page) when `sites/index.html` exists. Link to repo.\n+- **Meta tags:** `og:image` points to `sites/box/og-card.svg`; `og:title` = name; `og:description` = tagline.\n+- **Accessibility:**\n+  - 3D box wrapper has `aria-label=\"Product visualization of <name>\"`.\n+  - Face content is real DOM (not `background-image`); screen readers and crawlers see content.\n+  - `@media (prefers-reduced-motion: reduce)` disables `transform`, falls back to flat layout.\n+  - All face text meets WCAG AA contrast against face background.\n+  - Card link in product page is keyboard-focusable with visible focus ring.\n+\n+### 6.2 Embeddable card (in product page)\n+\n+Plain rectangular card, ~320 px wide, no 3D, brand frame. Shows `name`, `tagline`, `status` pill, link `View product box →` to `/box/`.\n+\n+```html\n+<!-- product-box-embed:start -->\n+<a class=\"product-box-card\" href=\"box/\" aria-label=\"View product box for Specorator\">\n+  <span class=\"status-pill status-envisioned\">Envisioned</span>\n+  <h3>Specorator</h3>\n+  <p>Specs first, code second.</p>\n+  <span class=\"card-cta\">View product box →</span>\n+</a>\n+<!-- product-box-embed:end -->\n+```\n+\n+### 6.3 og-card SVG\n+\n+Static SVG mirror of the front face: name, tagline, status pill. No 3D. Sized 1200 × 630 for social previews. Generated by the agent in the same pass; no headless browser required.\n+\n+### 6.4 Slot injection rules\n+\n+- Agent searches `sites/index.html` for paired markers `<!-- product-box-embed:start -->` and `<!-- product-box-embed:end -->`.\n+- Both present → replace everything between them. Idempotent.\n+- Both absent → append the start marker, card, and end marker after the `<main>` opening tag (or after the `<header>` if no `<main>`). Report the change explicitly in the PR summary.\n+- Start present without end (or vice versa) → refuse to write, surface error to user. Do not silently corrupt.\n+- The card itself links to `box/`; styles live in `sites/box/styles.css`, which `sites/index.html` `<link>`s.",
      "path": "docs/superpowers/specs/2026-05-01-product-box-design.md",
      "commit_id": "593c2f7aa99668b8c6410953333475f926fe0e81",
      "original_commit_id": "593c2f7aa99668b8c6410953333475f926fe0e81",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use one stylesheet location for embedded card styles**\n\nThis rule says the embedded card styles live in `sites/box/styles.css`, but the next section states card styles must live in root `sites/styles.css`; these are conflicting contracts in the same spec. Following the §6.4 wording would couple product-page styling to the box stylesheet and contradict the ownership model, which can produce inconsistent implementations and drift between agent behavior and verify checks.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T15:11:57Z",
      "updated_at": "2026-05-01T15:11:57Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173731378",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173731378"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173731378"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173731378/reactions",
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
      "original_line": 171,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 171,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173757565",
      "pull_request_review_id": 4211780626,
      "id": 3173757565,
      "node_id": "PRRC_kwDOSNUxQM69K7J9",
      "diff_hunk": "@@ -0,0 +1,2362 @@\n+# Product Box Implementation Plan\n+\n+> **For agentic workers:** REQUIRED: Use `superpowers:subagent-driven-development` (if subagents available) or `superpowers:executing-plans` to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.\n+\n+**Goal:** Add a `product-box` feature to the Specorator template — a stage-aware, public visualization of the envisioned product that pairs with the existing product page through a marker-slot contract.\n+\n+**Architecture:** A skill orchestrates content (source resolution, user prompts, `box.yml` cache); a dedicated agent renders content (HTML, CSS, SVG, slot injection). The seam between them is a single typed YAML file. Verify-gate enforces schema, brand tokens, slot-marker integrity, and asset references.\n+\n+**Tech Stack:** TypeScript via `tsx`, `node:test` for unit tests, the existing `yaml` package for parsing, plain HTML/CSS for the output, the existing GitHub Pages workflow for deploy.\n+\n+**Note on test execution:** The repo's `npm run test:scripts` discovers all `tests/scripts/**/*.test.ts` and runs them; trailing path arguments are ignored. To run a single test file during TDD, call the runner directly:\n+\n+```bash\n+node --test --import tsx tests/scripts/product-box/<file>.test.ts\n+```\n+\n+Use `npm run test:scripts` for the full suite (verify-gate equivalent).\n+\n+**Spec source of truth:** [`docs/superpowers/specs/2026-05-01-product-box-design.md`](../specs/2026-05-01-product-box-design.md).\n+\n+---\n+\n+## File Structure\n+\n+### New files\n+\n+```\n+.claude/skills/product-box/SKILL.md                orchestrator skill\n+.claude/skills/product-box/README.md               folder entry doc\n+.claude/agents/product-box-designer.md             renderer agent\n+.claude/commands/product/box.md                    slash /product:box\n+sites/box/box.yml                                  canonical content cache (sample)\n+sites/box/index.html                               standalone box page\n+sites/box/styles.css                               box-page styles (lifts brand tokens)\n+sites/box/og-card.svg                              static social-share image\n+sites/box/README.md                                folder entry doc\n+docs/product-box.md                                methodology doc\n+docs/adr/0017-add-product-box-feature.md           ADR\n+\n+scripts/lib/product-box/types.ts                   TypeScript types for box.yml\n+scripts/lib/product-box/validate.ts                schema validator\n+scripts/lib/product-box/skill-hash.ts              canonical sha256 over content fields\n+scripts/lib/product-box/derive-status.ts           status derivation rule\n+scripts/lib/product-box/derive-stage.ts            stage derivation rule\n+scripts/lib/product-box/resolve-sources.ts         priority-chain source resolver\n+scripts/lib/product-box/render.ts                  pure renderer (yaml -> html/css/svg)\n+scripts/lib/product-box/inject-slot.ts             product-page slot injector\n+scripts/check-product-box.ts                       verify-gate check (schema, slots, tokens, refs)\n+\n+tests/scripts/product-box/validate.test.ts\n+tests/scripts/product-box/skill-hash.test.ts\n+tests/scripts/product-box/derive-status.test.ts\n+tests/scripts/product-box/derive-stage.test.ts\n+tests/scripts/product-box/resolve-sources.test.ts\n+tests/scripts/product-box/render.test.ts\n+tests/scripts/product-box/inject-slot.test.ts\n+tests/scripts/product-box/check-product-box.test.ts\n+tests/scripts/product-box/fixtures/*.yml\n+tests/scripts/product-box/snapshots/*.html\n+tests/scripts/product-box/README.md\n+```\n+\n+### Modified files\n+\n+```\n+sites/index.html                                    + slot markers, + card stylesheet link\n+sites/styles.css                                    + .product-box-card and .status-pill variants\n+.claude/agents/product-page-designer.md             + slot-ownership note\n+.claude/skills/product-page/SKILL.md                + slot-preservation rule\n+.claude/skills/orchestrate/SKILL.md                 + auto-hook calls\n+README.md                                           + skill row\n+.claude/memory/MEMORY.md                            + index entry\n+CLAUDE.md                                           + table row if surfaced\n+docs/sink.md                                        + sites/box/ + box.yml destinations\n+scripts/lib/tasks.ts                                + check:product-box entry\n+package.json                                        + check:product-box npm script\n+```\n+\n+---\n+\n+## Chunk 1: Foundation — branch, ADR, methodology doc\n+\n+### Task 1.1: Create topic branch via worktree\n+\n+**Files:**\n+- New: `.worktrees/product-box/` (worktree path)\n+\n+- [ ] **Step 1: Create the worktree and branch**\n+\n+From the repository root:\n+\n+```bash\n+git worktree add -b feat/product-box .worktrees/product-box main\n+cd .worktrees/product-box\n+```\n+\n+Expected: `Preparing worktree (new branch 'feat/product-box')` followed by checkout output.\n+\n+- [ ] **Step 2: Confirm branch and clean state**\n+\n+```bash\n+git status\n+git rev-parse --abbrev-ref HEAD\n+```\n+\n+Expected: `On branch feat/product-box`, clean tree.\n+\n+- [ ] **Step 3: Move spec and plan files from main into this branch**\n+\n+Both files were written on main but never committed there. Copy them into the worktree, then revert them on main.\n+\n+```bash\n+mkdir -p docs/superpowers/specs docs/superpowers/plans\n+cp ../../docs/superpowers/specs/2026-05-01-product-box-design.md docs/superpowers/specs/\n+cp ../../docs/superpowers/plans/2026-05-01-product-box.md docs/superpowers/plans/\n+```\n+\n+- [ ] **Step 4: Commit spec and plan files**\n+\n+```bash\n+git add docs/superpowers/specs/2026-05-01-product-box-design.md \\\n+        docs/superpowers/plans/2026-05-01-product-box.md\n+git commit -m \"docs(product-box): add design spec and implementation plan\"\n+```\n+\n+- [ ] **Step 5: Clean up main**\n+\n+```bash\n+cd ../../\n+git restore docs/superpowers/specs/2026-05-01-product-box-design.md\n+git restore docs/superpowers/plans/2026-05-01-product-box.md",
      "path": "docs/superpowers/plans/2026-05-01-product-box.md",
      "commit_id": "3d781bd734bd49ccec53256cd9d3b3a085c0eba0",
      "original_commit_id": "3d781bd734bd49ccec53256cd9d3b3a085c0eba0",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Replace untracked-file cleanup command on main**\n\nStep 5 says these spec/plan files were “never committed” on `main`, but then uses `git restore` to remove them; `git restore` exits with `pathspec ... did not match any file(s) known to git` for untracked paths, so an implementer following this flow will hit a hard failure during cleanup. This is actionable because the same section explicitly defines the untracked-file scenario, so the command sequence is internally inconsistent and breaks the documented workflow.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-01T15:17:35Z",
      "updated_at": "2026-05-01T15:17:35Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173757565",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173757565"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/144#discussion_r3173757565"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/144"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3173757565/reactions",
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
      "original_start_line": 130,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 131,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 131,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
