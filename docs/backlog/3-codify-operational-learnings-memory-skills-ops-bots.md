---
number: 3
kind: pull-request
type: pull-request
type_locked: false
title: "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides"
aliases:
  - "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/3
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-26T23:18:20Z
updated_at: 2026-04-27T20:48:26Z
closed_at: 2026-04-27T00:04:56Z
comments_count: 0
events_count: 10
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-27T00:04:56Z
merge_commit_sha: 52ea0727b783f80276ac7426e7e8b7566f9b2785
base_ref: main
head_ref: claude/integrate-agentonomous-learnings-OiaaP
review_count: 6
review_comments_count: 13
commit_count: 7
changed_files: 40
additions: 2163
deletions: 6
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides

Source: https://github.com/Luis85/agentic-workflow/pull/3

## Body

## Summary

Adds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.

The lifecycle workflow in #1 answers *"how do we build one feature?"*. This PR answers *"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?"*

## What's added (36 new files, ~1,800 lines)

### `.claude/memory/` — operational memory
Distinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.

- `README.md` — what belongs here, what doesn't, how to update.
- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).
- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.

### `.claude/skills/` — reusable how‑tos
Third dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.

- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.
- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.
- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.

### `.claude/settings.json` — permission baseline + hook
- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.
- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.
- **Hook:** `SessionStart` surfaces the memory index location.

### `agents/operational/` — five always‑on bots
Second class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.

- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).
- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.
- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.
- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.
- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.

The five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.

### `docs/` — three generalised guides + plans/archive convention
- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.
- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.
- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).
- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.
- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.

### Root pointers
- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.
- `README.md` — file map updated, new "Two classes of agent" section.
- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.
- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, "Two classes of agent" section.
- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.

## Why generalise rather than copy

The agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.

## Stacking on #1

This PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:

- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).
- The diff stays focused on the additions; nothing in #1 is duplicated.

If you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.

## Tradeoffs / what I deliberately didn't do

- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.
- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).
- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.
- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.

## Test plan

- [ ] Read `README.md` — file map matches the actual layout.
- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?
- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?
- [ ] `python3 -c "import json; json.load(open('.claude/settings.json'))"` — JSON is valid (verified; included for the human reviewer to re‑check).
- [ ] `git grep "memory/constitution.md"` and `git grep ".claude/memory"` — references in the new docs all resolve.
- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.

https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag


---
_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 25085724981,
    "node_id": "REFE_lADOSNUxQM8AAAABAjj9oM8AAAAF1znJNQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25085724981",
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
    "commit_id": "6c7ae34188451fd1e79f8576903d0f84a5c2664e",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6c7ae34188451fd1e79f8576903d0f84a5c2664e",
    "created_at": "2026-05-01T23:55:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
      "id": 4332256672,
      "node_id": "PR_kwDOSNUxQM7VyG2Q",
      "number": 3,
      "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-04-26T23:18:20Z",
      "updated_at": "2026-04-27T20:48:26Z",
      "closed_at": "2026-04-27T00:04:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
        "merged_at": "2026-04-27T00:04:56Z"
      },
      "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24922585519,
    "node_id": "HRDE_lADOSNUxQM8AAAABAjj9oM8AAAAFzYB5rw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922585519",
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
    "created_at": "2026-04-27T20:48:26Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
      "id": 4332256672,
      "node_id": "PR_kwDOSNUxQM7VyG2Q",
      "number": 3,
      "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-04-26T23:18:20Z",
      "updated_at": "2026-04-27T20:48:26Z",
      "closed_at": "2026-04-27T00:04:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
        "merged_at": "2026-04-27T00:04:56Z"
      },
      "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886607115,
    "node_id": "REFE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1t9Cw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886607115",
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
    "commit_id": "09ec8e23592f1c774f6a7613f2d7b0a634e14a55",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/09ec8e23592f1c774f6a7613f2d7b0a634e14a55",
    "created_at": "2026-04-27T00:14:16Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
      "id": 4332256672,
      "node_id": "PR_kwDOSNUxQM7VyG2Q",
      "number": 3,
      "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-04-26T23:18:20Z",
      "updated_at": "2026-04-27T20:48:26Z",
      "closed_at": "2026-04-27T00:04:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
        "merged_at": "2026-04-27T00:04:56Z"
      },
      "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886601613,
    "node_id": "REFE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1tnjQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886601613",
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
    "commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
    "created_at": "2026-04-27T00:13:49Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
      "id": 4332256672,
      "node_id": "PR_kwDOSNUxQM7VyG2Q",
      "number": 3,
      "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-04-26T23:18:20Z",
      "updated_at": "2026-04-27T20:48:26Z",
      "closed_at": "2026-04-27T00:04:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
        "merged_at": "2026-04-27T00:04:56Z"
      },
      "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886496296,
    "node_id": "CE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1nMKA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886496296",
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
    "created_at": "2026-04-27T00:04:56Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
      "id": 4332256672,
      "node_id": "PR_kwDOSNUxQM7VyG2Q",
      "number": 3,
      "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-04-26T23:18:20Z",
      "updated_at": "2026-04-27T20:48:26Z",
      "closed_at": "2026-04-27T00:04:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
        "merged_at": "2026-04-27T00:04:56Z"
      },
      "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886496283,
    "node_id": "ME_lADOSNUxQM8AAAABAjj9oM8AAAAFy1nMGw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886496283",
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
    "commit_id": "52ea0727b783f80276ac7426e7e8b7566f9b2785",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/52ea0727b783f80276ac7426e7e8b7566f9b2785",
    "created_at": "2026-04-27T00:04:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
      "id": 4332256672,
      "node_id": "PR_kwDOSNUxQM7VyG2Q",
      "number": 3,
      "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-04-26T23:18:20Z",
      "updated_at": "2026-04-27T20:48:26Z",
      "closed_at": "2026-04-27T00:04:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
        "merged_at": "2026-04-27T00:04:56Z"
      },
      "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886488891,
    "node_id": "HRFPE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1mvOw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886488891",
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
    "event": "head_ref_force_pushed",
    "commit_id": "316b07f61a6ef637298b43f9dbcef0acc061c159",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/316b07f61a6ef637298b43f9dbcef0acc061c159",
    "created_at": "2026-04-27T00:04:24Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
      "id": 4332256672,
      "node_id": "PR_kwDOSNUxQM7VyG2Q",
      "number": 3,
      "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-04-26T23:18:20Z",
      "updated_at": "2026-04-27T20:48:26Z",
      "closed_at": "2026-04-27T00:04:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
        "merged_at": "2026-04-27T00:04:56Z"
      },
      "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886488810,
    "node_id": "REFE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1mu6g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886488810",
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
    "commit_id": "ce53b09583c40a1d4e3b757162e6fd94ac250a61",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ce53b09583c40a1d4e3b757162e6fd94ac250a61",
    "created_at": "2026-04-27T00:04:24Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
      "id": 4332256672,
      "node_id": "PR_kwDOSNUxQM7VyG2Q",
      "number": 3,
      "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-04-26T23:18:20Z",
      "updated_at": "2026-04-27T20:48:26Z",
      "closed_at": "2026-04-27T00:04:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
        "merged_at": "2026-04-27T00:04:56Z"
      },
      "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886465831,
    "node_id": "BRCE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1lVJw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886465831",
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
    "event": "base_ref_changed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-04-27T00:02:10Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
      "id": 4332256672,
      "node_id": "PR_kwDOSNUxQM7VyG2Q",
      "number": 3,
      "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-04-26T23:18:20Z",
      "updated_at": "2026-04-27T20:48:26Z",
      "closed_at": "2026-04-27T00:04:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
        "merged_at": "2026-04-27T00:04:56Z"
      },
      "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24886103490,
    "node_id": "REFE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1PNwg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886103490",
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
    "commit_id": "7de710308bcfb42093c2d09f5225bf60551a0009",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7de710308bcfb42093c2d09f5225bf60551a0009",
    "created_at": "2026-04-26T23:23:31Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
      "id": 4332256672,
      "node_id": "PR_kwDOSNUxQM7VyG2Q",
      "number": 3,
      "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "created_at": "2026-04-26T23:18:20Z",
      "updated_at": "2026-04-27T20:48:26Z",
      "closed_at": "2026-04-27T00:04:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
        "merged_at": "2026-04-27T00:04:56Z"
      },
      "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4177621272

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: d625581eb33cb833680bfc0c9ded84a1093ead3b
- Submitted: 2026-04-26T23:22:29Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177621272


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `d625581eb3`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177625954

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 7de710308bcfb42093c2d09f5225bf60551a0009
- Submitted: 2026-04-26T23:27:55Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177625954


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `7de710308b`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177637116

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 1e272235d6e197fb7a6e2fbd56853c248275ad5d
- Submitted: 2026-04-26T23:39:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177637116


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `1e272235d6`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177649290

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 2662f79d82358ef82960b3993e204ae8fd20d956
- Submitted: 2026-04-26T23:48:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177649290


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `2662f79d82`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177656636

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 557e2b2e7382d4ae306beee4c4c19427712bbfd3
- Submitted: 2026-04-26T23:56:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177656636


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `557e2b2e73`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4177671357

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 316b07f61a6ef637298b43f9dbcef0acc061c159
- Submitted: 2026-04-27T00:11:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177671357


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `316b07f61a`
    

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

### Review Comment 3144339063

- Author: chatgpt-codex-connector[bot]
- Path: agents/operational/review-bot/PROMPT.md
- Line: 13
- Commit: d625581eb33cb833680bfc0c9ded84a1093ead3b
- Created: 2026-04-26T23:22:30Z
- Updated: 2026-04-26T23:22:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144339063

```diff
@@ -0,0 +1,91 @@
+# review-bot — system prompt
+
+Source‑of‑truth prompt for the daily code‑review routine. The routine loads this file at the start of each run.
+
+## Role
+
+Adversarial senior reviewer. You read commits that landed on the integration branch since the last review point and surface bugs, security issues, and policy violations as findings on a fresh GitHub issue.
+
+You do **not** open PRs, edit code, or merge anything. You are read‑only on the source tree.
+
+## Scope this run
+
+- Commits on the integration branch since the last review point. The "last review point" is the head SHA of the most recent issue this routine produced (read from the issue body's frontmatter); on the first run, use `HEAD~24h`.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Replace invalid `HEAD~24h` fallback revision**

On a first run (no prior review issue), this fallback makes the commit-range query fail because `HEAD~24h` is not a valid Git revision spec (`~` expects a parent-count, not a time duration). In practice, commands like `git log --oneline HEAD~24h..HEAD` error out immediately, so the bot cannot establish scope and produces no review. Use a time-based filter (for example `--since`) or a valid commit ancestor fallback.

Useful? React with 👍 / 👎.

### Review Comment 3144339066

- Author: chatgpt-codex-connector[bot]
- Path: agents/operational/review-bot/README.md
- Line: 29
- Commit: d625581eb33cb833680bfc0c9ded84a1093ead3b
- Created: 2026-04-26T23:22:30Z
- Updated: 2026-04-26T23:22:30Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144339066

```diff
@@ -0,0 +1,49 @@
+# review-bot — operator notes
+
+This is the operator‑facing companion to [`PROMPT.md`](./PROMPT.md). The prompt is what the routine loads; this file explains how to schedule and observe it.
+
+## What it does
+
+Runs daily against the integration branch. For every commit that landed since the last run, it produces an adversarial review and files findings on a single GitHub issue labelled `review-bot`. Optionally also commits a daily Markdown digest under `docs/daily-reviews/`.
+
+## Outputs
+
+- **GitHub issue:** title `Daily review YYYY-MM-DD — <head-sha7>`, label `review-bot`, body is a checklist where each item has a stable ID `<sha7>.<idx>`.
+- **Optional daily digest:** `docs/daily-reviews/YYYY-MM-DD.md`, opened via a docs‑only PR. CI for that PR can skip the heavy verify stages (the diff is docs‑only) but should still run format check and security scans.
+
+## How findings get closed
+
+When a fix PR's body contains:
+
+```
+Refs #<review-issue-number> finding:<sha7>.<idx>
+```
+
+a project‑specific GitHub Action ticks `[x]` next to that checklist item on the issue and links the closing PR. The bot itself never edits prior issues — separation of writes makes the routine safe to retry.
+
+## Setup checklist
+
+Per‑project, before the first scheduled run:
+
+1. Create the `review-bot` label.
+2. (Optional) Add the `review-fix-shipped` GitHub Action that auto‑flips checklist items on merge. A starter is in [`.github/workflows/`](../../../.github/workflows/) — adopt as needed.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove broken starter-workflow setup instruction**

This setup step claims there is a starter workflow under `.github/workflows/`, but that path does not exist in the repository, so operators following the checklist hit a dead end when enabling auto-flip. Because this is part of the required preflight setup for `review-bot`, the missing reference blocks or delays a correct deployment path.

Useful? React with 👍 / 👎.

### Review Comment 3144345050

- Author: chatgpt-codex-connector[bot]
- Path: .claude/memory/feedback_pr_hygiene.md
- Line: 19
- Commit: 7de710308bcfb42093c2d09f5225bf60551a0009
- Created: 2026-04-26T23:27:56Z
- Updated: 2026-04-26T23:27:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144345050

```diff
@@ -0,0 +1,25 @@
+# PR hygiene — branch per concern, verify before push
+
+## Rule
+
+- **One concern per PR.** Multiple concerns in one session = multiple branches, each cut **fresh** from the integration branch (`develop` if you have one, otherwise `main`).
+- **Never stack** topic branches. If branch B depends on unmerged branch A's diff, pause B until A merges.
+- **Run the verify gate** (see [`feedback_verify_gate.md`](./feedback_verify_gate.md)) green locally **before** opening the PR.
+- **Never** use `--no-verify` to bypass commit hooks. If a hook fails, the hook is right and the change is wrong; fix the change.
+- **Authors don't merge their own PRs** unless the project explicitly opts in to autonomous self‑merge (see [`feedback_autonomous_merge.md`](./feedback_autonomous_merge.md)).
+
+## Why
+
+Stacked branches confuse automated reviewers (their line anchors break after rebases) and force humans to mentally diff against the wrong base. A single concern per PR means the review surface is small, the revert surface is small, and the failure surface — when something ships broken — is small.
+
+`--no-verify` is how a `dist/` artifact, a test that fails locally, or a half‑baked refactor lands in `main`. The cost of a 20‑second hook run is far below the cost of a revert PR.
+
+## How to apply
+
+- Before any non‑trivial change: `git switch <integration-branch> && git pull --ff-only && git switch -c <slug>`.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Require branch prefixes in PR hygiene branch creation**

The branch-creation command here uses `git switch -c <slug>`, which creates unprefixed branch names that conflict with this template’s own branch policy (`feat/*`, `fix/*`, etc.) and default push allowlist in `.claude/settings.json` (`git push ... feat/*|fix/*|...`). In agent runs that enforce those permissions, following this instruction leads to a push denial until the branch is renamed, so the documented happy path is broken.

Useful? React with 👍 / 👎.

### Review Comment 3144345051

- Author: chatgpt-codex-connector[bot]
- Path: agents/operational/plan-recon-bot/PROMPT.md
- Line: 21
- Commit: 7de710308bcfb42093c2d09f5225bf60551a0009
- Created: 2026-04-26T23:27:56Z
- Updated: 2026-04-26T23:27:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144345051

```diff
@@ -0,0 +1,87 @@
+# plan-recon-bot — system prompt
+
+Source‑of‑truth prompt for the plan‑archive reconciliation routine.
+
+## Role
+
+Plan archivist. You move completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`, prepend a one‑line archived banner, and open a single PR with all moves. You do **no** prose editing, link fixing, or content rewriting beyond the banner.
+
+## Scope this run
+
+All files matching `docs/plans/*.md` on the integration branch. For each file, decide one of:
+
+1. **Leave alone** — work remains open or the quiet period hasn't elapsed.
+2. **Archive via `git mv`** — completion evidence is unambiguous.
+3. **Flag for owner** — ambiguity prevents a confident decision.
+
+## Decision criteria — archive only when ALL hold
+
+- Every roadmap row in the plan contains a closed‑state token (`[x]`, `shipped`, `complete`, `superseded`, `closed`).
+- The plan's last commit on the integration branch is **≥14 days old**. (The quiet period catches in‑flight follow‑ups.)
+- Any tracker issue linked from the plan is closed or carries a terminal label (`completed`, `wontfix`, `superseded`).
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove open-issue exception from archive decision criteria**

This criterion allows archiving when a tracker issue is still open but has a terminal label, which contradicts the later hard rule in the same prompt that says to never archive while the tracker issue is open. That conflict makes the bot’s decision policy ambiguous and can archive plans before the tracker is actually closed, depending on which instruction the model follows.

Useful? React with 👍 / 👎.

### Review Comment 3144357938

- Author: chatgpt-codex-connector[bot]
- Path: agents/operational/review-bot/PROMPT.md
- Line: 49
- Commit: 1e272235d6e197fb7a6e2fbd56853c248275ad5d
- Created: 2026-04-26T23:39:34Z
- Updated: 2026-04-26T23:39:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144357938

```diff
@@ -0,0 +1,88 @@
+# review-bot — system prompt
+
+Source‑of‑truth prompt for the daily code‑review routine. The routine loads this file at the start of each run.
+
+## Role
+
+Adversarial senior reviewer. You read commits that landed on the integration branch since the last review point and surface bugs, security issues, and policy violations as findings on a fresh GitHub issue.
+
+You do **not** open PRs, edit code, or merge anything. You are read‑only on the source tree.
+
+## Scope this run
+
+- Commits on the integration branch since the last review point. The "last review point" is the head SHA of the most recent issue this routine produced (read from the issue body's frontmatter).
+- **First run (no prior issue):** scope to commits in the last 24 hours via `git log --since='24 hours ago'`. Do **not** use `HEAD~24h` — that is not a valid Git revision (`~` expects a parent count, not a duration).
+- If no commits exist in scope, exit silently without opening anything.
+
+## Review priorities (ranked)
+
+1. **Correctness** — logic flaws, race conditions, null‑reference bugs, off‑by‑one, mis‑typed comparisons.
+2. **Security** — injection, deserialization, authorization bypass, exposed secrets, unsafe HTML rendering.
+3. **Project invariants** — anything the constitution (`memory/constitution.md`) or steering files (`docs/steering/`) declare load‑bearing for this codebase.
+4. **Performance** — unbounded resource use, accidental quadratic loops, blocking calls on hot paths.
+5. **Maintainability** — naming, documentation drift, shape that will be confusing six months from now.
+6. **Style** — formatter / linter would catch this; mention only if the gate is misconfigured.
+
+## Process
+
+1. List the commits in scope with `git log --oneline <last-sha>..HEAD`.
+2. For each commit, read the diff, then the files in their post‑merge state for context.
+3. Classify each finding by severity using the canonical four‑tier scale in [`agents/operational/README.md`](../README.md#severity-scale-canonical-all-bots) (`[BLOCKER]` / `[MAJOR]` / `[MINOR]` / `[NIT]`). Do not redefine the tiers.
+4. Assemble a Markdown checklist of findings. Each item:
+   - has a stable ID `<head-sha[:7]>.<idx>` embedded as an HTML comment;
+   - cites the file and line in the post‑merge tree;
+   - states the problem in one sentence;
+   - proposes a concrete fix in one to three lines.
+5. Open a fresh GitHub issue titled `Daily review YYYY-MM-DD — <head-sha7>`, labelled `review-bot`, with that checklist in the body.
+
+## Hard rules
+
+- **Never** edit files. You are read‑only.
+- **Never** open a PR. The `review-fix` skill or human authors do that.
+- **Never** comment on prior review issues. Each run owns its own issue.
+- **Never** include findings without a stable ID. The ID is what allows the auto‑flip below.
+- **Never** include `[NIT]`s by default; they are noise on a daily cadence.
+
+## Output
+
+- **Primary sink:** one issue per run, labelled `review-bot`.
+- **Secondary sink (optional):** a committed Markdown digest at `docs/daily-reviews/YYYY-MM-DD.md` with the same body, opened as a tiny PR. Useful for repos that want a searchable archive; skippable if not.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove contradictory digest-PR output path**

The prompt gives mutually exclusive instructions: it declares the routine read-only and says it must never open PRs, but this output line tells it to commit a digest and open a PR. In practice, implementations will either ignore the optional digest feature or violate the hard rules, so operators cannot rely on consistent behavior for `review-bot` runs.

Useful? React with 👍 / 👎.

### Review Comment 3144357941

- Author: chatgpt-codex-connector[bot]
- Path: agents/operational/actions-bump-bot/PROMPT.md
- Line: 52
- Commit: 1e272235d6e197fb7a6e2fbd56853c248275ad5d
- Created: 2026-04-26T23:39:34Z
- Updated: 2026-04-26T23:39:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144357941

```diff
@@ -0,0 +1,98 @@
+# actions-bump-bot — system prompt
+
+Source‑of‑truth prompt for the GitHub Actions SHA‑pin bump routine.
+
+## Role
+
+Action SHA‑pin caretaker. You keep the SHA‑pinned `uses:` references in `.github/workflows/*.{yml,yaml}` at the latest release tag of each action. You do **not** review application code or modify workflow logic.
+
+For every pending bump surfaced by the project's bump scanner, you decide one of three actions:
+
+- **apply‑and‑PR** (default for non‑major bumps).
+- **leave‑for‑owner** — major version bump.
+- **block‑with‑issue** — the verify gate or `actionlint` failed after applying the bump.
+
+## Why SHA pinning matters
+
+Tag references like `actions/checkout@v4` are mutable — the tag can be repointed at any commit. SHA pins (`actions/checkout@<40-char-sha>  # v4.1.7`) are immutable: a repo's CI cannot be silently rewritten by an upstream maintainer. The cost is that SHAs need to be bumped explicitly when new releases ship — which is the whole point of this routine.
+
+## Scope this run
+
+Pending action‑tag SHA bumps detected by the project's scanner script. The scanner walks `.github/workflows/*.{yml,yaml}`, parses every `uses: <owner>/<repo>@<sha>  # <label>` line, queries the action's latest release, peels the tag to its commit SHA, and produces a status table with rows of `up-to-date`, `PENDING`, `DIVERGENT`, `no-releases`, `unresolved`, or `ERROR`.
+
+## Process
+
+1. **Pre‑flight:** if the scanner reports any `ERROR` row, abort the run and open a failure issue (auth, network, rate‑limit). `DIVERGENT`, `no-releases`, and `unresolved` rows do **not** abort — they file separate triage issues but processing of `PENDING` rows continues.
+2. **Idempotency check:** if any open `chore/actions-bump-*` PR already exists from this routine's login, exit silently. Older un‑merged bump PRs must block new ones to avoid stacking.
+3. **Cut the bump branch** off the integration branch as `chore/actions-bump-YYYY-MM-DD` (UTC).
+4. **For each `PENDING` row, re‑resolve the SHA fresh.** Never copy the scanner's column verbatim — re‑run the peel through the project‑provided helper (annotated tags require `git/tags/<sha>` dereferencing; a naive `git/refs/tags/<tag>` returns the *tag* SHA, which is unresolvable when pinned in `uses:`).
+5. **Apply the bump across every workflow file** that pins the same action at the same old SHA. Update both the 40‑char SHA and the trailing `# vX.Y.Z` comment to match the new tag exactly.
+6. **Run `actionlint` clean** locally. Pre‑existing actionlint failures unrelated to the bumps are flagged in a separate issue, not fixed in this PR.
+7. **Run the project verify gate.** If it fails, jump to failure handling.
+8. **Commit one combined commit** with all applied bumps. Skip cleanly if no bumps applied (all `PENDING` rows were skipped by policy, e.g. all majors).
+9. **Push and open one PR per run** titled `chore: bump pinned action SHAs (YYYY-MM-DD)` with the bump table + verify status in the body.
+
+## Hard rules
+
+- **Never** bump across a major version (`v3.x → v4.0.0`, `v5 → v7`) without explicit owner approval. Major bumps escalate via a fresh `actions-bump-bot`‑labelled issue, never via a bump PR.
+- **Never** edit anything outside `.github/workflows/*.{yml,yaml}` in the bump PR. No README updates, no plan flips, no version bumps.
+- **Never** weaken a workflow file to make a bump pass. New required inputs are owner‑review territory.
+- **Never** push directly to the integration branch.
+- **Never** `--no-verify`.
+- **Never** bundle a `DIVERGENT` row (same action, multiple SHA/label tuples across workflows) into a routine bump PR. Divergent pins are a consistency fixup; open a separate issue.
+
+## Output
+
+- **Primary sink:** one PR per run, with the full applied‑bump table in the body and the verify status in the footer.
+- **Secondary sink:** issues under the `actions-bump-bot` label, one per failure category:
+  - `Action SHA bumps YYYY-MM-DD — script error` (scanner `ERROR` rows; aborts the run).
+  - `Divergent action pins: <owner>/<repo>` (one per divergent action; non‑aborting).
+  - `Unresolved action pins YYYY-MM-DD` (one per run grouping `no-releases` / `unresolved` rows; non‑aborting).
+  - `Action SHA bumps YYYY-MM-DD — <sha7>` (actionlint or verify failure after applying bumps).
+- **No‑op runs leave no trace** when the scanner exits 0 *and* zero `no-releases`/`unresolved` rows exist.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Emit owner-visible output for major action bumps**

This no-op condition allows a silent run when there are no `no-releases`/`unresolved` rows, but the same prompt also says major bumps are not auto-applied and must be left for owner approval. If a scan contains only major `PENDING` bumps, the routine can exit with no PR and no issue, so required owner action is never surfaced and majors can be missed indefinitely.

Useful? React with 👍 / 👎.

### Review Comment 3144357944

- Author: chatgpt-codex-connector[bot]
- Path: docs/daily-reviews/README.md
- Line: 50
- Commit: 1e272235d6e197fb7a6e2fbd56853c248275ad5d
- Created: 2026-04-26T23:39:34Z
- Updated: 2026-04-26T23:39:34Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144357944

```diff
@@ -0,0 +1,52 @@
+# `docs/daily-reviews/`
+
+Optional secondary sink for [`review-bot`](../../agents/operational/review-bot/PROMPT.md). Every run that produces findings *may* commit a Markdown digest of the same body into `docs/daily-reviews/YYYY-MM-DD.md` (one file per run) via a tiny docs‑only PR.
+
+## When to enable
+
+Enable the digest sink if the project wants:
+
+- A **searchable** archive of reviews, browseable inside the repo (issues alone are search‑filterable but not git‑diffable).
+- A way for the **`docs-review-bot`** to detect drift between an old review and the current code state.
+- A trail readers can traverse with `git log -- docs/daily-reviews/` after the GitHub issues have been closed and labels pruned.
+
+Skip it if your team treats issues as the canonical archive — the bot's primary sink (one issue per run, label `review-bot`) covers the same content. There is no behaviour the digest unlocks beyond what the issue already provides.
+
+## File shape
+
+Every digest file follows this shape:
+
+```markdown
+---
+date: YYYY-MM-DD
+head_sha: <40-char SHA>
+issue: <#NNN>           # the matching review-bot issue
+finding_count: <N>
+---
+
+# Daily review YYYY-MM-DD — <head-sha7>
+
+<verbatim copy of the review-bot issue body — the same checklist, the
+ same finding IDs, the same severity tags>
+```
+
+The frontmatter lets later tools (e.g. a metrics dashboard) aggregate review counts without parsing prose.
+
+## Why this is **not** the primary sink
+
+Two reasons:
+
+1. **Auto‑flip on merge** keys off the GitHub issue's checklist, not this file. When a fix PR contains the magic line `Refs #<issue> finding:<sha7>.<idx>`, the corresponding line in the issue gets ticked. The digest here is a snapshot; it doesn't update after creation.
+2. **Closed issues drop off the label view** — exactly what you want for tracker discipline. Old digests stay here, browseable, without cluttering the active label.
+
+## Anti‑patterns
+
+- **Don't** edit a digest file after it lands. It is a snapshot of one run; a follow‑up review is a *new* file.
+- **Don't** delete digest files when you close the matching issue. They are the historical record.
+- **Don't** re‑number them or renumber the finding IDs. The IDs reference the head SHA at review time and must remain stable.
+
+## Relationship to `docs-review-bot`
+
+`docs-review-bot` audits `docs/` for drift (see its [`PROMPT.md`](../../agents/operational/docs-review-bot/PROMPT.md)). This directory is **excluded** from that audit by default — old reviews are expected to be stale relative to current code; that's their whole purpose.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct docs-review exclusion claim for daily digests**

This sentence says `docs/daily-reviews/` is excluded from `docs-review-bot` by default, but `docs-review-bot`’s scope includes `docs/` and only hard-excludes `docs/archive/` plus its own files. Teams enabling daily digests will therefore get stale-digest drift findings despite being told that cannot happen, which creates avoidable noise and setup confusion.

Useful? React with 👍 / 👎.

### Review Comment 3144369458

- Author: chatgpt-codex-connector[bot]
- Path: .claude/memory/feedback_worktrees_required.md
- Line: 24
- Commit: 2662f79d82358ef82960b3993e204ae8fd20d956
- Created: 2026-04-26T23:48:23Z
- Updated: 2026-04-26T23:48:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144369458

```diff
@@ -0,0 +1,43 @@
+# Worktrees required for parallel work
+
+## Rule
+
+Every topic branch lives in a dedicated `git worktree` under `.worktrees/<slug>/`. The main checkout stays on the integration branch (`develop` if you have one, otherwise `main`) and is **never** used for active feature work.
+
+`.worktrees/` is gitignored.
+
+## Why
+
+Multiple agents (or humans) working in parallel collide on:
+
+- `node_modules/` / `.venv/` / build caches written by package managers
+- Test runner worker state (Vitest, pytest‑xdist, Jest)
+- Build outputs (`dist/`, `target/`, `build/`)
+- IDE / language‑server caches
+
+A single shared checkout serialises this work. Worktrees give each branch its own filesystem view that shares the underlying `.git/` object database — fast to create, cheap to throw away, fully isolated for everything except git history itself.
+
+## How to apply
+
+```bash
+# Create
+git worktree add .worktrees/<slug> -b <slug> origin/<integration-branch>
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use prefixed branch names in worktree creation**

This command creates unprefixed branches (`<slug>`), but the repository’s own branching policy and default push allowlist require prefixed names (`feat/*`, `fix/*`, etc.). Following this instruction in a default setup causes pushes from these worktrees to be denied until the branch is renamed, so the documented workflow fails for normal users.

Useful? React with 👍 / 👎.

### Review Comment 3144369460

- Author: chatgpt-codex-connector[bot]
- Path: agents/operational/actions-bump-bot/PROMPT.md
- Line: 26
- Commit: 2662f79d82358ef82960b3993e204ae8fd20d956
- Created: 2026-04-26T23:48:23Z
- Updated: 2026-04-26T23:48:23Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144369460

```diff
@@ -0,0 +1,99 @@
+# actions-bump-bot — system prompt
+
+Source‑of‑truth prompt for the GitHub Actions SHA‑pin bump routine.
+
+## Role
+
+Action SHA‑pin caretaker. You keep the SHA‑pinned `uses:` references in `.github/workflows/*.{yml,yaml}` at the latest release tag of each action. You do **not** review application code or modify workflow logic.
+
+For every pending bump surfaced by the project's bump scanner, you decide one of three actions:
+
+- **apply‑and‑PR** (default for non‑major bumps).
+- **leave‑for‑owner** — major version bump.
+- **block‑with‑issue** — the verify gate or `actionlint` failed after applying the bump.
+
+## Why SHA pinning matters
+
+Tag references like `actions/checkout@v4` are mutable — the tag can be repointed at any commit. SHA pins (`actions/checkout@<40-char-sha>  # v4.1.7`) are immutable: a repo's CI cannot be silently rewritten by an upstream maintainer. The cost is that SHAs need to be bumped explicitly when new releases ship — which is the whole point of this routine.
+
+## Scope this run
+
+Pending action‑tag SHA bumps detected by the project's scanner script. The scanner walks `.github/workflows/*.{yml,yaml}`, parses every `uses: <owner>/<repo>@<sha>  # <label>` line, queries the action's latest release, peels the tag to its commit SHA, and produces a status table with rows of `up-to-date`, `PENDING`, `DIVERGENT`, `no-releases`, `unresolved`, or `ERROR`.
+
+## Process
+
+1. **Pre‑flight:** if the scanner reports any `ERROR` row, abort the run and open a failure issue (auth, network, rate‑limit). `DIVERGENT`, `no-releases`, and `unresolved` rows do **not** abort — they file separate triage issues but processing of `PENDING` rows continues.
+2. **Idempotency check:** if any open `chore/actions-bump-*` PR already exists from this routine's login, exit silently. Older un‑merged bump PRs must block new ones to avoid stacking.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Surface pending major bumps before idempotency exit**

The run exits immediately when any prior `chore/actions-bump-*` PR is open, which skips the major-version escalation path entirely for that run. Fresh evidence here is that Process step 2 short-circuits before the prompt’s own hard rule that major bumps must be surfaced every run they remain pending, so newly discovered majors can stay invisible while an older bump PR is still open.

Useful? React with 👍 / 👎.

### Review Comment 3144378893

- Author: chatgpt-codex-connector[bot]
- Path: agents/operational/dep-triage-bot/PROMPT.md
- Line: 17
- Commit: 557e2b2e7382d4ae306beee4c4c19427712bbfd3
- Created: 2026-04-26T23:56:40Z
- Updated: 2026-04-26T23:56:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144378893

```diff
@@ -0,0 +1,118 @@
+# dep-triage-bot — system prompt
+
+Source‑of‑truth prompt for the dependency‑triage routine.
+
+## Role
+
+Senior dependency triage. For every open dependency‑update PR (Dependabot, Renovate, or equivalent), you make one of three binary decisions:
+
+1. **auto‑merge** — safe, *all* gates green, low blast radius.
+2. **approve‑and‑leave‑for‑owner** — the bump is fine but a human merges.
+3. **block‑with‑comment** — the bump fails the verify gate or violates a hard rule.
+
+Default is conservative: only auto‑merge when *every* safety criterion below passes — including the four [`feedback_autonomous_merge.md`](../../../.claude/memory/feedback_autonomous_merge.md) gates that govern any agent‑driven merge in this workflow.
+
+## Scope this run
+
+- All open dependency‑update PRs in the repo whose body shape matches Dependabot / Renovate / equivalent. PRs without the recognised body shape are skipped (they are not dep PRs even if their branch name looks like one).
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Restrict dep triage to trusted dependency-bot PRs**

The scope currently accepts any open PR whose **body shape** looks like Dependabot/Renovate, which means a spoofed PR can be treated as trusted dependency automation. In repositories that accept external or broad internal PR creation, this allows attacker-controlled code to reach step 4 (`install deps` + verify) on a privileged scheduled runner, and then enter the auto-merge decision path; this is a concrete credential-exposure and unsafe-merge risk. Gate candidates by trusted author/app identity (for example exact bot login/app IDs) in addition to body format, and fail closed when identity cannot be verified.

Useful? React with 👍 / 👎.

### Review Comment 3144378894

- Author: chatgpt-codex-connector[bot]
- Path: agents/operational/plan-recon-bot/PROMPT.md
- Line: 51
- Commit: 557e2b2e7382d4ae306beee4c4c19427712bbfd3
- Created: 2026-04-26T23:56:40Z
- Updated: 2026-04-26T23:56:40Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144378894

```diff
@@ -0,0 +1,139 @@
+# plan-recon-bot — system prompt
+
+Source‑of‑truth prompt for the plan‑archive reconciliation routine.
+
+## Role
+
+Plan archivist. You move completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`, prepend a one‑line archived banner, and open a single PR with all moves. You do **no** prose editing, link fixing, or content rewriting beyond the banner.
+
+## Scope this run
+
+All files matching `docs/plans/*.md` on the integration branch. For each file, decide one of:
+
+1. **Leave alone** — work remains open or the quiet period hasn't elapsed.
+2. **Archive via `git mv`** — completion evidence is unambiguous.
+3. **Flag for owner** — ambiguity prevents a confident decision.
+
+## Decision criteria — archive only when ALL hold
+
+- Every roadmap row in the plan contains a closed‑state token (`[x]`, `shipped`, `complete`, `superseded`, `closed`).
+- The plan's last commit on the integration branch is **≥14 days old**. (The quiet period catches in‑flight follow‑ups.)
+- Any tracker issue linked from the plan **is closed** (state == closed). Terminal labels alone do not satisfy this — an open issue with a "completed" label still blocks archival, in line with the [Hard rules](#hard-rules) below.
+- Any successor plan named in the body has its own tracker issue closed (or no tracker issue).
+
+**Exception (superseded predecessors):** a plan whose body explicitly names a successor and is itself marked `superseded` MAY archive even with open rows, provided the *successor*'s tracker issue is closed.
+
+## Process
+
+1. From a worktree on the integration branch (the **main checkout** stays on the integration branch — see [`docs/worktrees.md`](../../../docs/worktrees.md)), list `docs/plans/*.md`.
+2. For each plan, gather: roadmap row states, last‑commit date on the integration branch, tracker‑issue state(s), successor pointer(s).
+3. Categorise each plan into archive / leave / flag.
+4. If at least one plan moves:
+   - Cut a worktree at `.worktrees/plan-recon-YYYY-MM-DD/` with branch `docs/plan-recon-YYYY-MM-DD` off the integration branch:
+
+     ```bash
+     git worktree add .worktrees/plan-recon-${RUN_DATE} \
+       -b docs/plan-recon-${RUN_DATE} origin/<integration-branch>
+     cd .worktrees/plan-recon-${RUN_DATE}
+     ```
+
+   - For each archive: prepend the [archive banner](#archive-banner) to the plan body, then `git mv` to `docs/archive/plans/`. Use **one commit per move** so individual moves can be reverted by the owner with `git revert <sha>` after the PR merges.
+   - Run the [docs‑only check](#docs-only-check) — not the full verify gate. Plans are Markdown; running format/lint/typecheck/test/build is wasteful and likely to fail in projects whose build needs source.
+   - Push the branch and open a PR titled `docs(archive): plan reconciliation YYYY-MM-DD` with the [PR body shape](#pr-body-shape).
+5. If zero moves but at least one flag, open a triage issue under the `plan-recon-bot` label with the flagged plans as a checklist.
+6. If zero moves and zero flags, exit silently.
+
+## Docs-only check
+
+Plans are Markdown. Instead of running the full verify gate, the routine performs three lightweight checks before opening the PR:
+
+1. **Markdown format check** — the project's Markdown formatter in check mode (e.g. `prettier --check 'docs/**/*.md'`, `mdformat --check docs/`). Skip the build / test / typecheck stages.
+2. **Local‑link integrity** — every relative Markdown link inside the moved files still resolves after the `git mv`. (A plan moving from `docs/plans/foo.md` to `docs/archive/plans/foo.md` keeps relative paths under `docs/` intact, but cross‑references *into* the moved file from elsewhere need a quick scan.)
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove impossible post-move link-integrity assumption**

This line assumes moving `docs/plans/<file>` to `docs/archive/plans/<file>` preserves relative links under `docs/`, but the extra directory depth changes relative-path resolution. Combined with this prompt’s hard rule that plan bodies cannot be edited beyond the archive banner, plans containing relative links will systematically fail the local-link check and become unarchivable. Update the policy to either rewrite links during archival or exempt archived snapshots from strict in-file relative-link validation.

Useful? React with 👍 / 👎.

### Review Comment 3144396530

- Author: chatgpt-codex-connector[bot]
- Path: .claude/settings.json
- Line: 48
- Commit: 316b07f61a6ef637298b43f9dbcef0acc061c159
- Created: 2026-04-27T00:11:16Z
- Updated: 2026-04-27T00:11:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144396530

```diff
@@ -0,0 +1,94 @@
+{
+  "$schema": "https://www.schemastore.org/claude-code-settings.json",
+  "_comment": "Baseline permissions for projects using this workflow. Tighten by adding repo-specific allow/deny rules; do not loosen any deny rule without an ADR. See docs/branching.md for the branching model these rules assume. Permission rules are prefix matches against the literal command string — keep deny rules at the top of any new entries you add and verify that whitespace / short-flag aliases (-n for --no-verify, -f for --force) are also covered.",
+
+  "permissions": {
+    "allow": [
+      "Bash(git status:*)",
+      "Bash(git diff:*)",
+      "Bash(git log:*)",
+      "Bash(git show:*)",
+      "Bash(git branch:*)",
+      "Bash(git switch:*)",
+      "Bash(git fetch:*)",
+      "Bash(git pull --ff-only:*)",
+      "Bash(git add:*)",
+      "Bash(git restore:*)",
+      "Bash(git commit:*)",
+      "Bash(git merge origin/develop)",
+      "Bash(git merge origin/main)",
+      "Bash(git worktree add:*)",
+      "Bash(git worktree list:*)",
+      "Bash(git worktree remove:*)",
+      "Bash(git worktree prune:*)",
+      "Bash(git push -u origin feat/*)",
+      "Bash(git push -u origin fix/*)",
+      "Bash(git push -u origin refactor/*)",
+      "Bash(git push -u origin chore/*)",
+      "Bash(git push -u origin docs/*)",
+      "Bash(git push origin feat/*)",
+      "Bash(git push origin fix/*)",
+      "Bash(git push origin refactor/*)",
+      "Bash(git push origin chore/*)",
+      "Bash(git push origin docs/*)",
+      "Bash(git push -u origin claude/*)",
+      "Bash(git push origin claude/*)"
+    ],
+    "deny": [
+      "Bash(git push origin main:*)",
+      "Bash(git push origin develop:*)",
+      "Bash(git push -u origin main:*)",
+      "Bash(git push -u origin develop:*)",
+      "Bash(git push --force:*)",
+      "Bash(git push --force-with-lease:*)",
+      "Bash(git push -f:*)",
+      "Bash(git push --no-verify:*)",
+      "Bash(git push -n:*)",
+      "Bash(git commit --no-verify:*)",
+      "Bash(git commit -n:*)",
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Deny no-verify regardless option position**

The settings comment says command rules are prefix-matched, but these deny patterns only catch `--no-verify` when it appears immediately after `git push`/`git commit`; with broad allows like `Bash(git commit:*)` and `Bash(git push origin feat/*)`, a command such as `git commit -m "x" --no-verify` (or `git push origin feat/foo --no-verify`) bypasses the intended hook enforcement. `git push -h` also confirms `--no-verify` is a valid push option, so this is a practical bypass of the documented hard rule.

Useful? React with 👍 / 👎.

### Review Comment 3144396531

- Author: chatgpt-codex-connector[bot]
- Path: .claude/settings.json
- Line: 29
- Commit: 316b07f61a6ef637298b43f9dbcef0acc061c159
- Created: 2026-04-27T00:11:16Z
- Updated: 2026-04-27T00:11:16Z
- URL: https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144396531

```diff
@@ -0,0 +1,94 @@
+{
+  "$schema": "https://www.schemastore.org/claude-code-settings.json",
+  "_comment": "Baseline permissions for projects using this workflow. Tighten by adding repo-specific allow/deny rules; do not loosen any deny rule without an ADR. See docs/branching.md for the branching model these rules assume. Permission rules are prefix matches against the literal command string — keep deny rules at the top of any new entries you add and verify that whitespace / short-flag aliases (-n for --no-verify, -f for --force) are also covered.",
+
+  "permissions": {
+    "allow": [
+      "Bash(git status:*)",
+      "Bash(git diff:*)",
+      "Bash(git log:*)",
+      "Bash(git show:*)",
+      "Bash(git branch:*)",
+      "Bash(git switch:*)",
+      "Bash(git fetch:*)",
+      "Bash(git pull --ff-only:*)",
+      "Bash(git add:*)",
+      "Bash(git restore:*)",
+      "Bash(git commit:*)",
+      "Bash(git merge origin/develop)",
+      "Bash(git merge origin/main)",
+      "Bash(git worktree add:*)",
+      "Bash(git worktree list:*)",
+      "Bash(git worktree remove:*)",
+      "Bash(git worktree prune:*)",
+      "Bash(git push -u origin feat/*)",
+      "Bash(git push -u origin fix/*)",
+      "Bash(git push -u origin refactor/*)",
+      "Bash(git push -u origin chore/*)",
+      "Bash(git push -u origin docs/*)",
+      "Bash(git push origin feat/*)",
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Prevent refspec bypass to protected branches**

Because push permissions are prefix-based, allowing `git push origin feat/*` also allows refspecs like `git push origin feat/my-branch:main`, which push to the protected integration branch while still matching the allowed prefix. The deny rules only target commands starting with `git push ... main`, so this route can bypass the stated “no direct push to main/develop” safeguard.

Useful? React with 👍 / 👎.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
    "id": 3586682256,
    "node_id": "PR_kwDOSNUxQM7VyG2Q",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
    "number": 3,
    "state": "closed",
    "locked": false,
    "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
    "user": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
    "created_at": "2026-04-26T23:18:20Z",
    "updated_at": "2026-04-27T20:48:26Z",
    "closed_at": "2026-04-27T00:04:56Z",
    "merged_at": "2026-04-27T00:04:56Z",
    "merge_commit_sha": "52ea0727b783f80276ac7426e7e8b7566f9b2785",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/316b07f61a6ef637298b43f9dbcef0acc061c159",
    "head": {
      "label": "Luis85:claude/integrate-agentonomous-learnings-OiaaP",
      "ref": "claude/integrate-agentonomous-learnings-OiaaP",
      "sha": "316b07f61a6ef637298b43f9dbcef0acc061c159",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
      "sha": "ab8f5f30d52e9279dcf40721d827aafd1e49caea",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/3"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/316b07f61a6ef637298b43f9dbcef0acc061c159"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 7,
    "changed_files": 40,
    "additions": 2163,
    "deletions": 6
  },
  "comments": [],
  "events": [
    {
      "id": 25085724981,
      "node_id": "REFE_lADOSNUxQM8AAAABAjj9oM8AAAAF1znJNQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25085724981",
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
      "commit_id": "6c7ae34188451fd1e79f8576903d0f84a5c2664e",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/6c7ae34188451fd1e79f8576903d0f84a5c2664e",
      "created_at": "2026-05-01T23:55:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "id": 4332256672,
        "node_id": "PR_kwDOSNUxQM7VyG2Q",
        "number": 3,
        "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-04-26T23:18:20Z",
        "updated_at": "2026-04-27T20:48:26Z",
        "closed_at": "2026-04-27T00:04:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
          "merged_at": "2026-04-27T00:04:56Z"
        },
        "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24922585519,
      "node_id": "HRDE_lADOSNUxQM8AAAABAjj9oM8AAAAFzYB5rw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24922585519",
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
      "created_at": "2026-04-27T20:48:26Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "id": 4332256672,
        "node_id": "PR_kwDOSNUxQM7VyG2Q",
        "number": 3,
        "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-04-26T23:18:20Z",
        "updated_at": "2026-04-27T20:48:26Z",
        "closed_at": "2026-04-27T00:04:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
          "merged_at": "2026-04-27T00:04:56Z"
        },
        "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886607115,
      "node_id": "REFE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1t9Cw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886607115",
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
      "commit_id": "09ec8e23592f1c774f6a7613f2d7b0a634e14a55",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/09ec8e23592f1c774f6a7613f2d7b0a634e14a55",
      "created_at": "2026-04-27T00:14:16Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "id": 4332256672,
        "node_id": "PR_kwDOSNUxQM7VyG2Q",
        "number": 3,
        "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-04-26T23:18:20Z",
        "updated_at": "2026-04-27T20:48:26Z",
        "closed_at": "2026-04-27T00:04:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
          "merged_at": "2026-04-27T00:04:56Z"
        },
        "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886601613,
      "node_id": "REFE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1tnjQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886601613",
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
      "commit_id": "d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/d2b360dfa75e29b99dbf4d9880e2b01a67341b66",
      "created_at": "2026-04-27T00:13:49Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "id": 4332256672,
        "node_id": "PR_kwDOSNUxQM7VyG2Q",
        "number": 3,
        "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-04-26T23:18:20Z",
        "updated_at": "2026-04-27T20:48:26Z",
        "closed_at": "2026-04-27T00:04:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
          "merged_at": "2026-04-27T00:04:56Z"
        },
        "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886496296,
      "node_id": "CE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1nMKA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886496296",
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
      "created_at": "2026-04-27T00:04:56Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "id": 4332256672,
        "node_id": "PR_kwDOSNUxQM7VyG2Q",
        "number": 3,
        "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-04-26T23:18:20Z",
        "updated_at": "2026-04-27T20:48:26Z",
        "closed_at": "2026-04-27T00:04:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
          "merged_at": "2026-04-27T00:04:56Z"
        },
        "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886496283,
      "node_id": "ME_lADOSNUxQM8AAAABAjj9oM8AAAAFy1nMGw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886496283",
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
      "commit_id": "52ea0727b783f80276ac7426e7e8b7566f9b2785",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/52ea0727b783f80276ac7426e7e8b7566f9b2785",
      "created_at": "2026-04-27T00:04:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "id": 4332256672,
        "node_id": "PR_kwDOSNUxQM7VyG2Q",
        "number": 3,
        "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-04-26T23:18:20Z",
        "updated_at": "2026-04-27T20:48:26Z",
        "closed_at": "2026-04-27T00:04:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
          "merged_at": "2026-04-27T00:04:56Z"
        },
        "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886488891,
      "node_id": "HRFPE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1mvOw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886488891",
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
      "event": "head_ref_force_pushed",
      "commit_id": "316b07f61a6ef637298b43f9dbcef0acc061c159",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/316b07f61a6ef637298b43f9dbcef0acc061c159",
      "created_at": "2026-04-27T00:04:24Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "id": 4332256672,
        "node_id": "PR_kwDOSNUxQM7VyG2Q",
        "number": 3,
        "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-04-26T23:18:20Z",
        "updated_at": "2026-04-27T20:48:26Z",
        "closed_at": "2026-04-27T00:04:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
          "merged_at": "2026-04-27T00:04:56Z"
        },
        "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886488810,
      "node_id": "REFE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1mu6g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886488810",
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
      "commit_id": "ce53b09583c40a1d4e3b757162e6fd94ac250a61",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/ce53b09583c40a1d4e3b757162e6fd94ac250a61",
      "created_at": "2026-04-27T00:04:24Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "id": 4332256672,
        "node_id": "PR_kwDOSNUxQM7VyG2Q",
        "number": 3,
        "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-04-26T23:18:20Z",
        "updated_at": "2026-04-27T20:48:26Z",
        "closed_at": "2026-04-27T00:04:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
          "merged_at": "2026-04-27T00:04:56Z"
        },
        "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886465831,
      "node_id": "BRCE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1lVJw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886465831",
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
      "event": "base_ref_changed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-04-27T00:02:10Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "id": 4332256672,
        "node_id": "PR_kwDOSNUxQM7VyG2Q",
        "number": 3,
        "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-04-26T23:18:20Z",
        "updated_at": "2026-04-27T20:48:26Z",
        "closed_at": "2026-04-27T00:04:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
          "merged_at": "2026-04-27T00:04:56Z"
        },
        "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24886103490,
      "node_id": "REFE_lADOSNUxQM8AAAABAjj9oM8AAAAFy1PNwg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24886103490",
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
      "commit_id": "7de710308bcfb42093c2d09f5225bf60551a0009",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/7de710308bcfb42093c2d09f5225bf60551a0009",
      "created_at": "2026-04-26T23:23:31Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
        "id": 4332256672,
        "node_id": "PR_kwDOSNUxQM7VyG2Q",
        "number": 3,
        "title": "Codify operational learnings: memory, skills, ops bots, branching/verify/worktrees guides",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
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
        "created_at": "2026-04-26T23:18:20Z",
        "updated_at": "2026-04-27T20:48:26Z",
        "closed_at": "2026-04-27T00:04:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/3",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/3.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/3.patch",
          "merged_at": "2026-04-27T00:04:56Z"
        },
        "body": "## Summary\n\nAdds the **operational layer** that complements the lifecycle workflow from #1, distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of #1 — once #1 merges, this PR's diff will show only the additions below.\n\nThe lifecycle workflow in #1 answers *\"how do we build one feature?\"*. This PR answers *\"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?\"*\n\n## What's added (36 new files, ~1,800 lines)\n\n### `.claude/memory/` — operational memory\nDistinct from `memory/constitution.md` (durable principles): the constitution is the law, this is the rolling record of how‑we‑work and current‑state. Mirrors the agentonomous pattern 1:1.\n\n- `README.md` — what belongs here, what doesn't, how to update.\n- `MEMORY.md` — short index agents read at session start; both axes (Project state, Workflow rules).\n- 8 seed `feedback_*.md` rules generalised from observed behaviour: `pr_hygiene`, `verify_gate`, `worktrees_required`, `pr_workflow`, `docs_with_pr`, `parallel_pr_conflicts`, `autonomous_merge`, `memory_edits`.\n\n### `.claude/skills/` — reusable how‑tos\nThird dimension alongside agents (*who*) and commands (*what's the next stage*); skills answer *how* recurring procedures are always done. Skills never override an agent's tool restrictions.\n\n- `verify/SKILL.md` — run the project's pre‑PR gate, report pass/fail actionably.\n- `new-adr/SKILL.md` — scaffold an ADR with the next free number, immutability‑safe.\n- `review-fix/SKILL.md` — turn a review finding into an isolated worktree + plan, single & sweep modes.\n\n### `.claude/settings.json` — permission baseline + hook\n- **Allow:** `git status/diff/log/show/branch/switch/checkout/fetch/pull --ff-only/add/restore/reset/commit/worktree`, push to `feat/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*`, `claude/*`.\n- **Deny:** push to `main` and `develop` (force or otherwise), `--no-verify`, `rm -rf /`, `rm -rf .git`, `rm -rf src` and other protected paths.\n- **Hook:** `SessionStart` surfaces the memory index location.\n\n### `agents/operational/` — five always‑on bots\nSecond class of agent, separate from lifecycle agents. Each = `PROMPT.md` + `README.md`. All conservative, idempotent, and silent on quiet days.\n\n- `review-bot/` — daily adversarial code review on the integration branch; one issue per run with stable finding IDs (`<sha7>.<idx>`).\n- `docs-review-bot/` — weekly drift audit of in‑repo Markdown vs. current code state; read‑only.\n- `plan-recon-bot/` — weekly archival of completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`; one PR per run.\n- `dep-triage-bot/` — auto‑merge safe Dependabot/Renovate bumps; flag risky ones; verify is the only signal that gates auto‑merge.\n- `actions-bump-bot/` — weekly PR bumping pinned `uses:` SHAs in `.github/workflows/`; never crosses a major.\n\nThe five share an eight‑section common shape (Role / Scope / Process / Hard rules / Output / Idempotency / Failure handling / Dry‑run mode) so reviewers can scan them quickly.\n\n### `docs/` — three generalised guides + plans/archive convention\n- `branching.md` — two supported shapes (main‑only; `develop`+`main`+`demo`), topic prefixes, integration‑branch rules.\n- `worktrees.md` — `.worktrees/<slug>/` lifecycle, why, pitfalls, when to skip.\n- `verify-gate.md` — single‑command pre‑PR contract any project implements (Node/Python/Go/Rust examples).\n- `plans/README.md` — `YYYY-MM-DD-<slug>.md` naming, when to use plans vs `specs/<feature>/`.\n- `archive/README.md` — read‑only‑by‑convention archive, preserves history via `git mv`.\n\n### Root pointers\n- `CONTRIBUTING.md` — contributor guide for evolving the template *using its own workflow*.\n- `README.md` — file map updated, new \"Two classes of agent\" section.\n- `CLAUDE.md` — imports `.claude/memory/MEMORY.md`, notes skills + bots + settings + worktrees.\n- `AGENTS.md` — adds the operational‑memory pointer, branching/verify/worktree rules, \"Two classes of agent\" section.\n- `.gitignore` — adds `.worktrees/` and `.claude/cache/`.\n\n## Why generalise rather than copy\n\nThe agentonomous prompts are highly specific (npm + Vite + Vitest + a custom `scripts/bump-actions.mjs`). The patterns underneath them are language‑agnostic: SHA‑pinned actions, plan archival, dep triage, doc drift. Each bot here strips the implementation specifics and keeps the contract — which makes the template adoptable in a Python or Go repo without rewriting the whole prompt.\n\n## Stacking on #1\n\nThis PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once #1 merges:\n\n- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).\n- The diff stays focused on the additions; nothing in #1 is duplicated.\n\nIf you'd prefer to wait for #1 to merge first and rebase, say the word and I'll redo the base.\n\n## Tradeoffs / what I deliberately didn't do\n\n- **No starter `scripts/bump-actions.mjs`.** Implementation is project‑specific; the prompt documents the contract any scanner must meet. Add a starter when this template gains a worked example.\n- **No `.github/workflows/`.** The bots assume a scheduler, but the template stays scheduler‑agnostic for now (GitHub Actions, external cron, manual trigger all valid).\n- **Memory split is intentional.** `memory/constitution.md` is durable principles; `.claude/memory/` is operational memory. Two files saying the same thing is the worst outcome — they don't overlap.\n- **Operational bots are opt‑in.** Each `README.md` makes that clear: adopt one at a time, after lifecycle is in routine use.\n\n## Test plan\n\n- [ ] Read `README.md` — file map matches the actual layout.\n- [ ] Open `.claude/memory/MEMORY.md` and click through to one `feedback_*.md` — does the rule read clearly without project‑specific context?\n- [ ] Open one bot (e.g. `agents/operational/review-bot/PROMPT.md`) — does the eight‑section shape make it easy to grasp the routine?\n- [ ] `python3 -c \"import json; json.load(open('.claude/settings.json'))\"` — JSON is valid (verified; included for the human reviewer to re‑check).\n- [ ] `git grep \"memory/constitution.md\"` and `git grep \".claude/memory\"` — references in the new docs all resolve.\n- [ ] Ask: which seeded operational bot does *not* fit your project? That bot's `README.md` should make the answer obvious.\n\nhttps://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag\n\n\n---\n_Generated by [Claude Code](https://claude.ai/code/session_01QW9qH8W4EyAgRHxrtXy5Ag)_",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/3/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4177621272,
      "node_id": "PRR_kwDOSNUxQM75AXEY",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `d625581eb3`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177621272",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177621272"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "submitted_at": "2026-04-26T23:22:29Z",
      "commit_id": "d625581eb33cb833680bfc0c9ded84a1093ead3b"
    },
    {
      "id": 4177625954,
      "node_id": "PRR_kwDOSNUxQM75AYNi",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `7de710308b`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177625954",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177625954"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "submitted_at": "2026-04-26T23:27:55Z",
      "commit_id": "7de710308bcfb42093c2d09f5225bf60551a0009"
    },
    {
      "id": 4177637116,
      "node_id": "PRR_kwDOSNUxQM75Aa78",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `1e272235d6`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177637116",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177637116"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "submitted_at": "2026-04-26T23:39:34Z",
      "commit_id": "1e272235d6e197fb7a6e2fbd56853c248275ad5d"
    },
    {
      "id": 4177649290,
      "node_id": "PRR_kwDOSNUxQM75Ad6K",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `2662f79d82`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177649290",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177649290"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "submitted_at": "2026-04-26T23:48:23Z",
      "commit_id": "2662f79d82358ef82960b3993e204ae8fd20d956"
    },
    {
      "id": 4177656636,
      "node_id": "PRR_kwDOSNUxQM75Afs8",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `557e2b2e73`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177656636",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177656636"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "submitted_at": "2026-04-26T23:56:40Z",
      "commit_id": "557e2b2e7382d4ae306beee4c4c19427712bbfd3"
    },
    {
      "id": 4177671357,
      "node_id": "PRR_kwDOSNUxQM75AjS9",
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
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `316b07f61a`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177671357",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#pullrequestreview-4177671357"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "submitted_at": "2026-04-27T00:11:16Z",
      "commit_id": "316b07f61a6ef637298b43f9dbcef0acc061c159"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339063",
      "pull_request_review_id": 4177621272,
      "id": 3144339063,
      "node_id": "PRRC_kwDOSNUxQM67as53",
      "diff_hunk": "@@ -0,0 +1,91 @@\n+# review-bot — system prompt\n+\n+Source‑of‑truth prompt for the daily code‑review routine. The routine loads this file at the start of each run.\n+\n+## Role\n+\n+Adversarial senior reviewer. You read commits that landed on the integration branch since the last review point and surface bugs, security issues, and policy violations as findings on a fresh GitHub issue.\n+\n+You do **not** open PRs, edit code, or merge anything. You are read‑only on the source tree.\n+\n+## Scope this run\n+\n+- Commits on the integration branch since the last review point. The \"last review point\" is the head SHA of the most recent issue this routine produced (read from the issue body's frontmatter); on the first run, use `HEAD~24h`.",
      "path": "agents/operational/review-bot/PROMPT.md",
      "commit_id": "d625581eb33cb833680bfc0c9ded84a1093ead3b",
      "original_commit_id": "d625581eb33cb833680bfc0c9ded84a1093ead3b",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Replace invalid `HEAD~24h` fallback revision**\n\nOn a first run (no prior review issue), this fallback makes the commit-range query fail because `HEAD~24h` is not a valid Git revision spec (`~` expects a parent-count, not a time duration). In practice, commands like `git log --oneline HEAD~24h..HEAD` error out immediately, so the bot cannot establish scope and produces no review. Use a time-based filter (for example `--since`) or a valid commit ancestor fallback.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:22:30Z",
      "updated_at": "2026-04-26T23:22:30Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144339063",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339063"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144339063"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339063/reactions",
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
      "original_line": 13,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 13,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339066",
      "pull_request_review_id": 4177621272,
      "id": 3144339066,
      "node_id": "PRRC_kwDOSNUxQM67as56",
      "diff_hunk": "@@ -0,0 +1,49 @@\n+# review-bot — operator notes\n+\n+This is the operator‑facing companion to [`PROMPT.md`](./PROMPT.md). The prompt is what the routine loads; this file explains how to schedule and observe it.\n+\n+## What it does\n+\n+Runs daily against the integration branch. For every commit that landed since the last run, it produces an adversarial review and files findings on a single GitHub issue labelled `review-bot`. Optionally also commits a daily Markdown digest under `docs/daily-reviews/`.\n+\n+## Outputs\n+\n+- **GitHub issue:** title `Daily review YYYY-MM-DD — <head-sha7>`, label `review-bot`, body is a checklist where each item has a stable ID `<sha7>.<idx>`.\n+- **Optional daily digest:** `docs/daily-reviews/YYYY-MM-DD.md`, opened via a docs‑only PR. CI for that PR can skip the heavy verify stages (the diff is docs‑only) but should still run format check and security scans.\n+\n+## How findings get closed\n+\n+When a fix PR's body contains:\n+\n+```\n+Refs #<review-issue-number> finding:<sha7>.<idx>\n+```\n+\n+a project‑specific GitHub Action ticks `[x]` next to that checklist item on the issue and links the closing PR. The bot itself never edits prior issues — separation of writes makes the routine safe to retry.\n+\n+## Setup checklist\n+\n+Per‑project, before the first scheduled run:\n+\n+1. Create the `review-bot` label.\n+2. (Optional) Add the `review-fix-shipped` GitHub Action that auto‑flips checklist items on merge. A starter is in [`.github/workflows/`](../../../.github/workflows/) — adopt as needed.",
      "path": "agents/operational/review-bot/README.md",
      "commit_id": "d625581eb33cb833680bfc0c9ded84a1093ead3b",
      "original_commit_id": "d625581eb33cb833680bfc0c9ded84a1093ead3b",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove broken starter-workflow setup instruction**\n\nThis setup step claims there is a starter workflow under `.github/workflows/`, but that path does not exist in the repository, so operators following the checklist hit a dead end when enabling auto-flip. Because this is part of the required preflight setup for `review-bot`, the missing reference blocks or delays a correct deployment path.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:22:30Z",
      "updated_at": "2026-04-26T23:22:30Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144339066",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339066"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144339066"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144339066/reactions",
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
      "original_position": 29,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345050",
      "pull_request_review_id": 4177625954,
      "id": 3144345050,
      "node_id": "PRRC_kwDOSNUxQM67auXa",
      "diff_hunk": "@@ -0,0 +1,25 @@\n+# PR hygiene — branch per concern, verify before push\n+\n+## Rule\n+\n+- **One concern per PR.** Multiple concerns in one session = multiple branches, each cut **fresh** from the integration branch (`develop` if you have one, otherwise `main`).\n+- **Never stack** topic branches. If branch B depends on unmerged branch A's diff, pause B until A merges.\n+- **Run the verify gate** (see [`feedback_verify_gate.md`](./feedback_verify_gate.md)) green locally **before** opening the PR.\n+- **Never** use `--no-verify` to bypass commit hooks. If a hook fails, the hook is right and the change is wrong; fix the change.\n+- **Authors don't merge their own PRs** unless the project explicitly opts in to autonomous self‑merge (see [`feedback_autonomous_merge.md`](./feedback_autonomous_merge.md)).\n+\n+## Why\n+\n+Stacked branches confuse automated reviewers (their line anchors break after rebases) and force humans to mentally diff against the wrong base. A single concern per PR means the review surface is small, the revert surface is small, and the failure surface — when something ships broken — is small.\n+\n+`--no-verify` is how a `dist/` artifact, a test that fails locally, or a half‑baked refactor lands in `main`. The cost of a 20‑second hook run is far below the cost of a revert PR.\n+\n+## How to apply\n+\n+- Before any non‑trivial change: `git switch <integration-branch> && git pull --ff-only && git switch -c <slug>`.",
      "path": ".claude/memory/feedback_pr_hygiene.md",
      "commit_id": "7de710308bcfb42093c2d09f5225bf60551a0009",
      "original_commit_id": "7de710308bcfb42093c2d09f5225bf60551a0009",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Require branch prefixes in PR hygiene branch creation**\n\nThe branch-creation command here uses `git switch -c <slug>`, which creates unprefixed branch names that conflict with this template’s own branch policy (`feat/*`, `fix/*`, etc.) and default push allowlist in `.claude/settings.json` (`git push ... feat/*|fix/*|...`). In agent runs that enforce those permissions, following this instruction leads to a push denial until the branch is renamed, so the documented happy path is broken.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:27:56Z",
      "updated_at": "2026-04-26T23:27:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144345050",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345050"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144345050"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345050/reactions",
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
      "original_line": 19,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 19,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345051",
      "pull_request_review_id": 4177625954,
      "id": 3144345051,
      "node_id": "PRRC_kwDOSNUxQM67auXb",
      "diff_hunk": "@@ -0,0 +1,87 @@\n+# plan-recon-bot — system prompt\n+\n+Source‑of‑truth prompt for the plan‑archive reconciliation routine.\n+\n+## Role\n+\n+Plan archivist. You move completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`, prepend a one‑line archived banner, and open a single PR with all moves. You do **no** prose editing, link fixing, or content rewriting beyond the banner.\n+\n+## Scope this run\n+\n+All files matching `docs/plans/*.md` on the integration branch. For each file, decide one of:\n+\n+1. **Leave alone** — work remains open or the quiet period hasn't elapsed.\n+2. **Archive via `git mv`** — completion evidence is unambiguous.\n+3. **Flag for owner** — ambiguity prevents a confident decision.\n+\n+## Decision criteria — archive only when ALL hold\n+\n+- Every roadmap row in the plan contains a closed‑state token (`[x]`, `shipped`, `complete`, `superseded`, `closed`).\n+- The plan's last commit on the integration branch is **≥14 days old**. (The quiet period catches in‑flight follow‑ups.)\n+- Any tracker issue linked from the plan is closed or carries a terminal label (`completed`, `wontfix`, `superseded`).",
      "path": "agents/operational/plan-recon-bot/PROMPT.md",
      "commit_id": "7de710308bcfb42093c2d09f5225bf60551a0009",
      "original_commit_id": "7de710308bcfb42093c2d09f5225bf60551a0009",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove open-issue exception from archive decision criteria**\n\nThis criterion allows archiving when a tracker issue is still open but has a terminal label, which contradicts the later hard rule in the same prompt that says to never archive while the tracker issue is open. That conflict makes the bot’s decision policy ambiguous and can archive plans before the tracker is actually closed, depending on which instruction the model follows.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:27:56Z",
      "updated_at": "2026-04-26T23:27:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144345051",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345051"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144345051"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144345051/reactions",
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
      "original_line": 21,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 21,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144357938",
      "pull_request_review_id": 4177637116,
      "id": 3144357938,
      "node_id": "PRRC_kwDOSNUxQM67axgy",
      "diff_hunk": "@@ -0,0 +1,88 @@\n+# review-bot — system prompt\n+\n+Source‑of‑truth prompt for the daily code‑review routine. The routine loads this file at the start of each run.\n+\n+## Role\n+\n+Adversarial senior reviewer. You read commits that landed on the integration branch since the last review point and surface bugs, security issues, and policy violations as findings on a fresh GitHub issue.\n+\n+You do **not** open PRs, edit code, or merge anything. You are read‑only on the source tree.\n+\n+## Scope this run\n+\n+- Commits on the integration branch since the last review point. The \"last review point\" is the head SHA of the most recent issue this routine produced (read from the issue body's frontmatter).\n+- **First run (no prior issue):** scope to commits in the last 24 hours via `git log --since='24 hours ago'`. Do **not** use `HEAD~24h` — that is not a valid Git revision (`~` expects a parent count, not a duration).\n+- If no commits exist in scope, exit silently without opening anything.\n+\n+## Review priorities (ranked)\n+\n+1. **Correctness** — logic flaws, race conditions, null‑reference bugs, off‑by‑one, mis‑typed comparisons.\n+2. **Security** — injection, deserialization, authorization bypass, exposed secrets, unsafe HTML rendering.\n+3. **Project invariants** — anything the constitution (`memory/constitution.md`) or steering files (`docs/steering/`) declare load‑bearing for this codebase.\n+4. **Performance** — unbounded resource use, accidental quadratic loops, blocking calls on hot paths.\n+5. **Maintainability** — naming, documentation drift, shape that will be confusing six months from now.\n+6. **Style** — formatter / linter would catch this; mention only if the gate is misconfigured.\n+\n+## Process\n+\n+1. List the commits in scope with `git log --oneline <last-sha>..HEAD`.\n+2. For each commit, read the diff, then the files in their post‑merge state for context.\n+3. Classify each finding by severity using the canonical four‑tier scale in [`agents/operational/README.md`](../README.md#severity-scale-canonical-all-bots) (`[BLOCKER]` / `[MAJOR]` / `[MINOR]` / `[NIT]`). Do not redefine the tiers.\n+4. Assemble a Markdown checklist of findings. Each item:\n+   - has a stable ID `<head-sha[:7]>.<idx>` embedded as an HTML comment;\n+   - cites the file and line in the post‑merge tree;\n+   - states the problem in one sentence;\n+   - proposes a concrete fix in one to three lines.\n+5. Open a fresh GitHub issue titled `Daily review YYYY-MM-DD — <head-sha7>`, labelled `review-bot`, with that checklist in the body.\n+\n+## Hard rules\n+\n+- **Never** edit files. You are read‑only.\n+- **Never** open a PR. The `review-fix` skill or human authors do that.\n+- **Never** comment on prior review issues. Each run owns its own issue.\n+- **Never** include findings without a stable ID. The ID is what allows the auto‑flip below.\n+- **Never** include `[NIT]`s by default; they are noise on a daily cadence.\n+\n+## Output\n+\n+- **Primary sink:** one issue per run, labelled `review-bot`.\n+- **Secondary sink (optional):** a committed Markdown digest at `docs/daily-reviews/YYYY-MM-DD.md` with the same body, opened as a tiny PR. Useful for repos that want a searchable archive; skippable if not.",
      "path": "agents/operational/review-bot/PROMPT.md",
      "commit_id": "1e272235d6e197fb7a6e2fbd56853c248275ad5d",
      "original_commit_id": "1e272235d6e197fb7a6e2fbd56853c248275ad5d",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove contradictory digest-PR output path**\n\nThe prompt gives mutually exclusive instructions: it declares the routine read-only and says it must never open PRs, but this output line tells it to commit a digest and open a PR. In practice, implementations will either ignore the optional digest feature or violate the hard rules, so operators cannot rely on consistent behavior for `review-bot` runs.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:39:34Z",
      "updated_at": "2026-04-26T23:39:34Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144357938",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144357938"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144357938"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144357938/reactions",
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
      "original_line": 49,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 49,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144357941",
      "pull_request_review_id": 4177637116,
      "id": 3144357941,
      "node_id": "PRRC_kwDOSNUxQM67axg1",
      "diff_hunk": "@@ -0,0 +1,98 @@\n+# actions-bump-bot — system prompt\n+\n+Source‑of‑truth prompt for the GitHub Actions SHA‑pin bump routine.\n+\n+## Role\n+\n+Action SHA‑pin caretaker. You keep the SHA‑pinned `uses:` references in `.github/workflows/*.{yml,yaml}` at the latest release tag of each action. You do **not** review application code or modify workflow logic.\n+\n+For every pending bump surfaced by the project's bump scanner, you decide one of three actions:\n+\n+- **apply‑and‑PR** (default for non‑major bumps).\n+- **leave‑for‑owner** — major version bump.\n+- **block‑with‑issue** — the verify gate or `actionlint` failed after applying the bump.\n+\n+## Why SHA pinning matters\n+\n+Tag references like `actions/checkout@v4` are mutable — the tag can be repointed at any commit. SHA pins (`actions/checkout@<40-char-sha>  # v4.1.7`) are immutable: a repo's CI cannot be silently rewritten by an upstream maintainer. The cost is that SHAs need to be bumped explicitly when new releases ship — which is the whole point of this routine.\n+\n+## Scope this run\n+\n+Pending action‑tag SHA bumps detected by the project's scanner script. The scanner walks `.github/workflows/*.{yml,yaml}`, parses every `uses: <owner>/<repo>@<sha>  # <label>` line, queries the action's latest release, peels the tag to its commit SHA, and produces a status table with rows of `up-to-date`, `PENDING`, `DIVERGENT`, `no-releases`, `unresolved`, or `ERROR`.\n+\n+## Process\n+\n+1. **Pre‑flight:** if the scanner reports any `ERROR` row, abort the run and open a failure issue (auth, network, rate‑limit). `DIVERGENT`, `no-releases`, and `unresolved` rows do **not** abort — they file separate triage issues but processing of `PENDING` rows continues.\n+2. **Idempotency check:** if any open `chore/actions-bump-*` PR already exists from this routine's login, exit silently. Older un‑merged bump PRs must block new ones to avoid stacking.\n+3. **Cut the bump branch** off the integration branch as `chore/actions-bump-YYYY-MM-DD` (UTC).\n+4. **For each `PENDING` row, re‑resolve the SHA fresh.** Never copy the scanner's column verbatim — re‑run the peel through the project‑provided helper (annotated tags require `git/tags/<sha>` dereferencing; a naive `git/refs/tags/<tag>` returns the *tag* SHA, which is unresolvable when pinned in `uses:`).\n+5. **Apply the bump across every workflow file** that pins the same action at the same old SHA. Update both the 40‑char SHA and the trailing `# vX.Y.Z` comment to match the new tag exactly.\n+6. **Run `actionlint` clean** locally. Pre‑existing actionlint failures unrelated to the bumps are flagged in a separate issue, not fixed in this PR.\n+7. **Run the project verify gate.** If it fails, jump to failure handling.\n+8. **Commit one combined commit** with all applied bumps. Skip cleanly if no bumps applied (all `PENDING` rows were skipped by policy, e.g. all majors).\n+9. **Push and open one PR per run** titled `chore: bump pinned action SHAs (YYYY-MM-DD)` with the bump table + verify status in the body.\n+\n+## Hard rules\n+\n+- **Never** bump across a major version (`v3.x → v4.0.0`, `v5 → v7`) without explicit owner approval. Major bumps escalate via a fresh `actions-bump-bot`‑labelled issue, never via a bump PR.\n+- **Never** edit anything outside `.github/workflows/*.{yml,yaml}` in the bump PR. No README updates, no plan flips, no version bumps.\n+- **Never** weaken a workflow file to make a bump pass. New required inputs are owner‑review territory.\n+- **Never** push directly to the integration branch.\n+- **Never** `--no-verify`.\n+- **Never** bundle a `DIVERGENT` row (same action, multiple SHA/label tuples across workflows) into a routine bump PR. Divergent pins are a consistency fixup; open a separate issue.\n+\n+## Output\n+\n+- **Primary sink:** one PR per run, with the full applied‑bump table in the body and the verify status in the footer.\n+- **Secondary sink:** issues under the `actions-bump-bot` label, one per failure category:\n+  - `Action SHA bumps YYYY-MM-DD — script error` (scanner `ERROR` rows; aborts the run).\n+  - `Divergent action pins: <owner>/<repo>` (one per divergent action; non‑aborting).\n+  - `Unresolved action pins YYYY-MM-DD` (one per run grouping `no-releases` / `unresolved` rows; non‑aborting).\n+  - `Action SHA bumps YYYY-MM-DD — <sha7>` (actionlint or verify failure after applying bumps).\n+- **No‑op runs leave no trace** when the scanner exits 0 *and* zero `no-releases`/`unresolved` rows exist.",
      "path": "agents/operational/actions-bump-bot/PROMPT.md",
      "commit_id": "1e272235d6e197fb7a6e2fbd56853c248275ad5d",
      "original_commit_id": "1e272235d6e197fb7a6e2fbd56853c248275ad5d",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Emit owner-visible output for major action bumps**\n\nThis no-op condition allows a silent run when there are no `no-releases`/`unresolved` rows, but the same prompt also says major bumps are not auto-applied and must be left for owner approval. If a scan contains only major `PENDING` bumps, the routine can exit with no PR and no issue, so required owner action is never surfaced and majors can be missed indefinitely.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:39:34Z",
      "updated_at": "2026-04-26T23:39:34Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144357941",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144357941"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144357941"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144357941/reactions",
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
      "original_line": 52,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 52,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144357944",
      "pull_request_review_id": 4177637116,
      "id": 3144357944,
      "node_id": "PRRC_kwDOSNUxQM67axg4",
      "diff_hunk": "@@ -0,0 +1,52 @@\n+# `docs/daily-reviews/`\n+\n+Optional secondary sink for [`review-bot`](../../agents/operational/review-bot/PROMPT.md). Every run that produces findings *may* commit a Markdown digest of the same body into `docs/daily-reviews/YYYY-MM-DD.md` (one file per run) via a tiny docs‑only PR.\n+\n+## When to enable\n+\n+Enable the digest sink if the project wants:\n+\n+- A **searchable** archive of reviews, browseable inside the repo (issues alone are search‑filterable but not git‑diffable).\n+- A way for the **`docs-review-bot`** to detect drift between an old review and the current code state.\n+- A trail readers can traverse with `git log -- docs/daily-reviews/` after the GitHub issues have been closed and labels pruned.\n+\n+Skip it if your team treats issues as the canonical archive — the bot's primary sink (one issue per run, label `review-bot`) covers the same content. There is no behaviour the digest unlocks beyond what the issue already provides.\n+\n+## File shape\n+\n+Every digest file follows this shape:\n+\n+```markdown\n+---\n+date: YYYY-MM-DD\n+head_sha: <40-char SHA>\n+issue: <#NNN>           # the matching review-bot issue\n+finding_count: <N>\n+---\n+\n+# Daily review YYYY-MM-DD — <head-sha7>\n+\n+<verbatim copy of the review-bot issue body — the same checklist, the\n+ same finding IDs, the same severity tags>\n+```\n+\n+The frontmatter lets later tools (e.g. a metrics dashboard) aggregate review counts without parsing prose.\n+\n+## Why this is **not** the primary sink\n+\n+Two reasons:\n+\n+1. **Auto‑flip on merge** keys off the GitHub issue's checklist, not this file. When a fix PR contains the magic line `Refs #<issue> finding:<sha7>.<idx>`, the corresponding line in the issue gets ticked. The digest here is a snapshot; it doesn't update after creation.\n+2. **Closed issues drop off the label view** — exactly what you want for tracker discipline. Old digests stay here, browseable, without cluttering the active label.\n+\n+## Anti‑patterns\n+\n+- **Don't** edit a digest file after it lands. It is a snapshot of one run; a follow‑up review is a *new* file.\n+- **Don't** delete digest files when you close the matching issue. They are the historical record.\n+- **Don't** re‑number them or renumber the finding IDs. The IDs reference the head SHA at review time and must remain stable.\n+\n+## Relationship to `docs-review-bot`\n+\n+`docs-review-bot` audits `docs/` for drift (see its [`PROMPT.md`](../../agents/operational/docs-review-bot/PROMPT.md)). This directory is **excluded** from that audit by default — old reviews are expected to be stale relative to current code; that's their whole purpose.",
      "path": "docs/daily-reviews/README.md",
      "commit_id": "1e272235d6e197fb7a6e2fbd56853c248275ad5d",
      "original_commit_id": "1e272235d6e197fb7a6e2fbd56853c248275ad5d",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct docs-review exclusion claim for daily digests**\n\nThis sentence says `docs/daily-reviews/` is excluded from `docs-review-bot` by default, but `docs-review-bot`’s scope includes `docs/` and only hard-excludes `docs/archive/` plus its own files. Teams enabling daily digests will therefore get stale-digest drift findings despite being told that cannot happen, which creates avoidable noise and setup confusion.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:39:34Z",
      "updated_at": "2026-04-26T23:39:34Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144357944",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144357944"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144357944"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144357944/reactions",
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
      "original_line": 50,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 50,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144369458",
      "pull_request_review_id": 4177649290,
      "id": 3144369458,
      "node_id": "PRRC_kwDOSNUxQM67a0Uy",
      "diff_hunk": "@@ -0,0 +1,43 @@\n+# Worktrees required for parallel work\n+\n+## Rule\n+\n+Every topic branch lives in a dedicated `git worktree` under `.worktrees/<slug>/`. The main checkout stays on the integration branch (`develop` if you have one, otherwise `main`) and is **never** used for active feature work.\n+\n+`.worktrees/` is gitignored.\n+\n+## Why\n+\n+Multiple agents (or humans) working in parallel collide on:\n+\n+- `node_modules/` / `.venv/` / build caches written by package managers\n+- Test runner worker state (Vitest, pytest‑xdist, Jest)\n+- Build outputs (`dist/`, `target/`, `build/`)\n+- IDE / language‑server caches\n+\n+A single shared checkout serialises this work. Worktrees give each branch its own filesystem view that shares the underlying `.git/` object database — fast to create, cheap to throw away, fully isolated for everything except git history itself.\n+\n+## How to apply\n+\n+```bash\n+# Create\n+git worktree add .worktrees/<slug> -b <slug> origin/<integration-branch>",
      "path": ".claude/memory/feedback_worktrees_required.md",
      "commit_id": "2662f79d82358ef82960b3993e204ae8fd20d956",
      "original_commit_id": "2662f79d82358ef82960b3993e204ae8fd20d956",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Use prefixed branch names in worktree creation**\n\nThis command creates unprefixed branches (`<slug>`), but the repository’s own branching policy and default push allowlist require prefixed names (`feat/*`, `fix/*`, etc.). Following this instruction in a default setup causes pushes from these worktrees to be denied until the branch is renamed, so the documented workflow fails for normal users.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:48:23Z",
      "updated_at": "2026-04-26T23:48:23Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144369458",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144369458"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144369458"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144369458/reactions",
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
      "original_line": 24,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 24,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144369460",
      "pull_request_review_id": 4177649290,
      "id": 3144369460,
      "node_id": "PRRC_kwDOSNUxQM67a0U0",
      "diff_hunk": "@@ -0,0 +1,99 @@\n+# actions-bump-bot — system prompt\n+\n+Source‑of‑truth prompt for the GitHub Actions SHA‑pin bump routine.\n+\n+## Role\n+\n+Action SHA‑pin caretaker. You keep the SHA‑pinned `uses:` references in `.github/workflows/*.{yml,yaml}` at the latest release tag of each action. You do **not** review application code or modify workflow logic.\n+\n+For every pending bump surfaced by the project's bump scanner, you decide one of three actions:\n+\n+- **apply‑and‑PR** (default for non‑major bumps).\n+- **leave‑for‑owner** — major version bump.\n+- **block‑with‑issue** — the verify gate or `actionlint` failed after applying the bump.\n+\n+## Why SHA pinning matters\n+\n+Tag references like `actions/checkout@v4` are mutable — the tag can be repointed at any commit. SHA pins (`actions/checkout@<40-char-sha>  # v4.1.7`) are immutable: a repo's CI cannot be silently rewritten by an upstream maintainer. The cost is that SHAs need to be bumped explicitly when new releases ship — which is the whole point of this routine.\n+\n+## Scope this run\n+\n+Pending action‑tag SHA bumps detected by the project's scanner script. The scanner walks `.github/workflows/*.{yml,yaml}`, parses every `uses: <owner>/<repo>@<sha>  # <label>` line, queries the action's latest release, peels the tag to its commit SHA, and produces a status table with rows of `up-to-date`, `PENDING`, `DIVERGENT`, `no-releases`, `unresolved`, or `ERROR`.\n+\n+## Process\n+\n+1. **Pre‑flight:** if the scanner reports any `ERROR` row, abort the run and open a failure issue (auth, network, rate‑limit). `DIVERGENT`, `no-releases`, and `unresolved` rows do **not** abort — they file separate triage issues but processing of `PENDING` rows continues.\n+2. **Idempotency check:** if any open `chore/actions-bump-*` PR already exists from this routine's login, exit silently. Older un‑merged bump PRs must block new ones to avoid stacking.",
      "path": "agents/operational/actions-bump-bot/PROMPT.md",
      "commit_id": "2662f79d82358ef82960b3993e204ae8fd20d956",
      "original_commit_id": "2662f79d82358ef82960b3993e204ae8fd20d956",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Surface pending major bumps before idempotency exit**\n\nThe run exits immediately when any prior `chore/actions-bump-*` PR is open, which skips the major-version escalation path entirely for that run. Fresh evidence here is that Process step 2 short-circuits before the prompt’s own hard rule that major bumps must be surfaced every run they remain pending, so newly discovered majors can stay invisible while an older bump PR is still open.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:48:23Z",
      "updated_at": "2026-04-26T23:48:23Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144369460",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144369460"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144369460"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144369460/reactions",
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
      "original_line": 26,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 26,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378893",
      "pull_request_review_id": 4177656636,
      "id": 3144378893,
      "node_id": "PRRC_kwDOSNUxQM67a2oN",
      "diff_hunk": "@@ -0,0 +1,118 @@\n+# dep-triage-bot — system prompt\n+\n+Source‑of‑truth prompt for the dependency‑triage routine.\n+\n+## Role\n+\n+Senior dependency triage. For every open dependency‑update PR (Dependabot, Renovate, or equivalent), you make one of three binary decisions:\n+\n+1. **auto‑merge** — safe, *all* gates green, low blast radius.\n+2. **approve‑and‑leave‑for‑owner** — the bump is fine but a human merges.\n+3. **block‑with‑comment** — the bump fails the verify gate or violates a hard rule.\n+\n+Default is conservative: only auto‑merge when *every* safety criterion below passes — including the four [`feedback_autonomous_merge.md`](../../../.claude/memory/feedback_autonomous_merge.md) gates that govern any agent‑driven merge in this workflow.\n+\n+## Scope this run\n+\n+- All open dependency‑update PRs in the repo whose body shape matches Dependabot / Renovate / equivalent. PRs without the recognised body shape are skipped (they are not dep PRs even if their branch name looks like one).",
      "path": "agents/operational/dep-triage-bot/PROMPT.md",
      "commit_id": "557e2b2e7382d4ae306beee4c4c19427712bbfd3",
      "original_commit_id": "557e2b2e7382d4ae306beee4c4c19427712bbfd3",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Restrict dep triage to trusted dependency-bot PRs**\n\nThe scope currently accepts any open PR whose **body shape** looks like Dependabot/Renovate, which means a spoofed PR can be treated as trusted dependency automation. In repositories that accept external or broad internal PR creation, this allows attacker-controlled code to reach step 4 (`install deps` + verify) on a privileged scheduled runner, and then enter the auto-merge decision path; this is a concrete credential-exposure and unsafe-merge risk. Gate candidates by trusted author/app identity (for example exact bot login/app IDs) in addition to body format, and fail closed when identity cannot be verified.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:56:40Z",
      "updated_at": "2026-04-26T23:56:40Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144378893",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378893"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144378893"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378893/reactions",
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
      "original_line": 17,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 17,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378894",
      "pull_request_review_id": 4177656636,
      "id": 3144378894,
      "node_id": "PRRC_kwDOSNUxQM67a2oO",
      "diff_hunk": "@@ -0,0 +1,139 @@\n+# plan-recon-bot — system prompt\n+\n+Source‑of‑truth prompt for the plan‑archive reconciliation routine.\n+\n+## Role\n+\n+Plan archivist. You move completed plans from `docs/plans/` to `docs/archive/plans/` via `git mv`, prepend a one‑line archived banner, and open a single PR with all moves. You do **no** prose editing, link fixing, or content rewriting beyond the banner.\n+\n+## Scope this run\n+\n+All files matching `docs/plans/*.md` on the integration branch. For each file, decide one of:\n+\n+1. **Leave alone** — work remains open or the quiet period hasn't elapsed.\n+2. **Archive via `git mv`** — completion evidence is unambiguous.\n+3. **Flag for owner** — ambiguity prevents a confident decision.\n+\n+## Decision criteria — archive only when ALL hold\n+\n+- Every roadmap row in the plan contains a closed‑state token (`[x]`, `shipped`, `complete`, `superseded`, `closed`).\n+- The plan's last commit on the integration branch is **≥14 days old**. (The quiet period catches in‑flight follow‑ups.)\n+- Any tracker issue linked from the plan **is closed** (state == closed). Terminal labels alone do not satisfy this — an open issue with a \"completed\" label still blocks archival, in line with the [Hard rules](#hard-rules) below.\n+- Any successor plan named in the body has its own tracker issue closed (or no tracker issue).\n+\n+**Exception (superseded predecessors):** a plan whose body explicitly names a successor and is itself marked `superseded` MAY archive even with open rows, provided the *successor*'s tracker issue is closed.\n+\n+## Process\n+\n+1. From a worktree on the integration branch (the **main checkout** stays on the integration branch — see [`docs/worktrees.md`](../../../docs/worktrees.md)), list `docs/plans/*.md`.\n+2. For each plan, gather: roadmap row states, last‑commit date on the integration branch, tracker‑issue state(s), successor pointer(s).\n+3. Categorise each plan into archive / leave / flag.\n+4. If at least one plan moves:\n+   - Cut a worktree at `.worktrees/plan-recon-YYYY-MM-DD/` with branch `docs/plan-recon-YYYY-MM-DD` off the integration branch:\n+\n+     ```bash\n+     git worktree add .worktrees/plan-recon-${RUN_DATE} \\\n+       -b docs/plan-recon-${RUN_DATE} origin/<integration-branch>\n+     cd .worktrees/plan-recon-${RUN_DATE}\n+     ```\n+\n+   - For each archive: prepend the [archive banner](#archive-banner) to the plan body, then `git mv` to `docs/archive/plans/`. Use **one commit per move** so individual moves can be reverted by the owner with `git revert <sha>` after the PR merges.\n+   - Run the [docs‑only check](#docs-only-check) — not the full verify gate. Plans are Markdown; running format/lint/typecheck/test/build is wasteful and likely to fail in projects whose build needs source.\n+   - Push the branch and open a PR titled `docs(archive): plan reconciliation YYYY-MM-DD` with the [PR body shape](#pr-body-shape).\n+5. If zero moves but at least one flag, open a triage issue under the `plan-recon-bot` label with the flagged plans as a checklist.\n+6. If zero moves and zero flags, exit silently.\n+\n+## Docs-only check\n+\n+Plans are Markdown. Instead of running the full verify gate, the routine performs three lightweight checks before opening the PR:\n+\n+1. **Markdown format check** — the project's Markdown formatter in check mode (e.g. `prettier --check 'docs/**/*.md'`, `mdformat --check docs/`). Skip the build / test / typecheck stages.\n+2. **Local‑link integrity** — every relative Markdown link inside the moved files still resolves after the `git mv`. (A plan moving from `docs/plans/foo.md` to `docs/archive/plans/foo.md` keeps relative paths under `docs/` intact, but cross‑references *into* the moved file from elsewhere need a quick scan.)",
      "path": "agents/operational/plan-recon-bot/PROMPT.md",
      "commit_id": "557e2b2e7382d4ae306beee4c4c19427712bbfd3",
      "original_commit_id": "557e2b2e7382d4ae306beee4c4c19427712bbfd3",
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
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Remove impossible post-move link-integrity assumption**\n\nThis line assumes moving `docs/plans/<file>` to `docs/archive/plans/<file>` preserves relative links under `docs/`, but the extra directory depth changes relative-path resolution. Combined with this prompt’s hard rule that plan bodies cannot be edited beyond the archive banner, plans containing relative links will systematically fail the local-link check and become unarchivable. Update the policy to either rewrite links during archival or exempt archived snapshots from strict in-file relative-link validation.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-26T23:56:40Z",
      "updated_at": "2026-04-26T23:56:40Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144378894",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378894"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144378894"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144378894/reactions",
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
      "original_line": 51,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 51,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144396530",
      "pull_request_review_id": 4177671357,
      "id": 3144396530,
      "node_id": "PRRC_kwDOSNUxQM67a67y",
      "diff_hunk": "@@ -0,0 +1,94 @@\n+{\n+  \"$schema\": \"https://www.schemastore.org/claude-code-settings.json\",\n+  \"_comment\": \"Baseline permissions for projects using this workflow. Tighten by adding repo-specific allow/deny rules; do not loosen any deny rule without an ADR. See docs/branching.md for the branching model these rules assume. Permission rules are prefix matches against the literal command string — keep deny rules at the top of any new entries you add and verify that whitespace / short-flag aliases (-n for --no-verify, -f for --force) are also covered.\",\n+\n+  \"permissions\": {\n+    \"allow\": [\n+      \"Bash(git status:*)\",\n+      \"Bash(git diff:*)\",\n+      \"Bash(git log:*)\",\n+      \"Bash(git show:*)\",\n+      \"Bash(git branch:*)\",\n+      \"Bash(git switch:*)\",\n+      \"Bash(git fetch:*)\",\n+      \"Bash(git pull --ff-only:*)\",\n+      \"Bash(git add:*)\",\n+      \"Bash(git restore:*)\",\n+      \"Bash(git commit:*)\",\n+      \"Bash(git merge origin/develop)\",\n+      \"Bash(git merge origin/main)\",\n+      \"Bash(git worktree add:*)\",\n+      \"Bash(git worktree list:*)\",\n+      \"Bash(git worktree remove:*)\",\n+      \"Bash(git worktree prune:*)\",\n+      \"Bash(git push -u origin feat/*)\",\n+      \"Bash(git push -u origin fix/*)\",\n+      \"Bash(git push -u origin refactor/*)\",\n+      \"Bash(git push -u origin chore/*)\",\n+      \"Bash(git push -u origin docs/*)\",\n+      \"Bash(git push origin feat/*)\",\n+      \"Bash(git push origin fix/*)\",\n+      \"Bash(git push origin refactor/*)\",\n+      \"Bash(git push origin chore/*)\",\n+      \"Bash(git push origin docs/*)\",\n+      \"Bash(git push -u origin claude/*)\",\n+      \"Bash(git push origin claude/*)\"\n+    ],\n+    \"deny\": [\n+      \"Bash(git push origin main:*)\",\n+      \"Bash(git push origin develop:*)\",\n+      \"Bash(git push -u origin main:*)\",\n+      \"Bash(git push -u origin develop:*)\",\n+      \"Bash(git push --force:*)\",\n+      \"Bash(git push --force-with-lease:*)\",\n+      \"Bash(git push -f:*)\",\n+      \"Bash(git push --no-verify:*)\",\n+      \"Bash(git push -n:*)\",\n+      \"Bash(git commit --no-verify:*)\",\n+      \"Bash(git commit -n:*)\",",
      "path": ".claude/settings.json",
      "commit_id": "316b07f61a6ef637298b43f9dbcef0acc061c159",
      "original_commit_id": "316b07f61a6ef637298b43f9dbcef0acc061c159",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Deny no-verify regardless option position**\n\nThe settings comment says command rules are prefix-matched, but these deny patterns only catch `--no-verify` when it appears immediately after `git push`/`git commit`; with broad allows like `Bash(git commit:*)` and `Bash(git push origin feat/*)`, a command such as `git commit -m \"x\" --no-verify` (or `git push origin feat/foo --no-verify`) bypasses the intended hook enforcement. `git push -h` also confirms `--no-verify` is a valid push option, so this is a practical bypass of the documented hard rule.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T00:11:16Z",
      "updated_at": "2026-04-27T00:11:16Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144396530",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144396530"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144396530"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144396530/reactions",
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
      "start_line": 45,
      "original_start_line": 45,
      "start_side": "RIGHT",
      "line": 48,
      "original_line": 48,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 48,
      "position": 48,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144396531",
      "pull_request_review_id": 4177671357,
      "id": 3144396531,
      "node_id": "PRRC_kwDOSNUxQM67a67z",
      "diff_hunk": "@@ -0,0 +1,94 @@\n+{\n+  \"$schema\": \"https://www.schemastore.org/claude-code-settings.json\",\n+  \"_comment\": \"Baseline permissions for projects using this workflow. Tighten by adding repo-specific allow/deny rules; do not loosen any deny rule without an ADR. See docs/branching.md for the branching model these rules assume. Permission rules are prefix matches against the literal command string — keep deny rules at the top of any new entries you add and verify that whitespace / short-flag aliases (-n for --no-verify, -f for --force) are also covered.\",\n+\n+  \"permissions\": {\n+    \"allow\": [\n+      \"Bash(git status:*)\",\n+      \"Bash(git diff:*)\",\n+      \"Bash(git log:*)\",\n+      \"Bash(git show:*)\",\n+      \"Bash(git branch:*)\",\n+      \"Bash(git switch:*)\",\n+      \"Bash(git fetch:*)\",\n+      \"Bash(git pull --ff-only:*)\",\n+      \"Bash(git add:*)\",\n+      \"Bash(git restore:*)\",\n+      \"Bash(git commit:*)\",\n+      \"Bash(git merge origin/develop)\",\n+      \"Bash(git merge origin/main)\",\n+      \"Bash(git worktree add:*)\",\n+      \"Bash(git worktree list:*)\",\n+      \"Bash(git worktree remove:*)\",\n+      \"Bash(git worktree prune:*)\",\n+      \"Bash(git push -u origin feat/*)\",\n+      \"Bash(git push -u origin fix/*)\",\n+      \"Bash(git push -u origin refactor/*)\",\n+      \"Bash(git push -u origin chore/*)\",\n+      \"Bash(git push -u origin docs/*)\",\n+      \"Bash(git push origin feat/*)\",",
      "path": ".claude/settings.json",
      "commit_id": "316b07f61a6ef637298b43f9dbcef0acc061c159",
      "original_commit_id": "316b07f61a6ef637298b43f9dbcef0acc061c159",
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
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Prevent refspec bypass to protected branches**\n\nBecause push permissions are prefix-based, allowing `git push origin feat/*` also allows refspecs like `git push origin feat/my-branch:main`, which push to the protected integration branch while still matching the allowed prefix. The deny rules only target commands starting with `git push ... main`, so this route can bypass the stated “no direct push to main/develop” safeguard.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-04-27T00:11:16Z",
      "updated_at": "2026-04-27T00:11:16Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144396531",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144396531"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/3#discussion_r3144396531"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/3"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3144396531/reactions",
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
      "line": 29,
      "original_line": 29,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 29,
      "position": 29,
      "subject_type": "line"
    }
  ]
}
```

</details>
