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

Source: https://github.com/Luis85/agentic-workflow/pull/3

## Summary

Adds the **operational layer** that complements the lifecycle workflow from [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]], distilled and generalised from patterns observed in the agentonomous repo (`develop` branch). Stacked on top of [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]] — once [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]] merges, this PR's diff will show only the additions below.

The lifecycle workflow in [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]] answers *"how do we build one feature?"*. This PR answers *"how do we work day‑to‑day in a repo where multiple agents and humans run in parallel, with always‑on routines watching for drift?"*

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

## Stacking on [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]]

This PR's base is `claude/spec-kit-foundation-h0Faq`, not `main`. Once [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]] merges:

- Re‑target this PR to `main` (or merge as‑is — GitHub will fast‑forward correctly).
- The diff stays focused on the additions; nothing in [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]] is duplicated.

If you'd prefer to wait for [[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]] to merge first and rebase, say the word and I'll redo the base.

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
