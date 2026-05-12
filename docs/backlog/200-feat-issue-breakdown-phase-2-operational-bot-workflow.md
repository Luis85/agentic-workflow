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

Source: https://github.com/Luis85/agentic-workflow/pull/200

## Summary

Phase 2 of the issue-breakdown track (issue [[183-v0-6-1-issue-breakdown-track-close-out]]). Ships the headless variant of `/issue:breakdown` so the `breakdown-me` label fires the bot end-to-end once an adopter wires a Claude Code runner.

- `agents/operational/issue-breakdown-bot/PROMPT.md` — stand-alone source-of-truth prompt. No transclusion of Phase 1 surfaces; sync with the interactive conductor and specialist agent flows through the shared design spec at `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` (per the file-level boundary required by the design and ADR-0022).
- `agents/operational/issue-breakdown-bot/README.md` — operator setup checklist, label semantics, trigger contract, refusal vs success outputs.
- `.github/workflows/issue-breakdown-bot.yml` — `on: issues.labeled` filtered to `breakdown-me`, per-issue concurrency group (`cancel-in-progress: false` so queued runs wait rather than race the parent-issue body edit), narrow `contents: write` / `issues: write` / `pull-requests: write` job permissions, SHA-pinned `actions/checkout` (matches the `verify.yml` pin so `actions-bump-bot` keeps both in lockstep). The model-invocation step is intentionally a placeholder so adopters wire their preferred Claude Code action without the template baking in a specific provider; until wired, the workflow posts a one-time comment to the issue explaining the gap.
- `tools/automation-registry.yml` — registers the new `operational-agent:issue-breakdown-bot` and `workflow:issue-breakdown-bot` entries (alphabetical insertion).

Phase 1 ([[184-feat-issue-breakdown-phase-1-conductor-agent-adr-0022]]) merged at `a8c7b3e` shipped the conductor, agent, slash command, ADR-0022, methodology doc, templates, and cross-references; Phase 2 is the deferred bot follow-up named in the design spec and in the issue body's Phase 2 scope.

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
- Tracking issue: [[183-v0-6-1-issue-breakdown-track-close-out]].

## Test plan

- [x] `npm run verify` green locally (test:scripts, check:automation-registry, check:agents, check:links, check:adr-index, check:commands, check:script-docs, check:workflow-docs, check:product-page, check:sites-tokens-mirror, check:frontmatter, check:obsidian, check:obsidian-assets, check:specs, check:roadmaps, check:traceability, check:token-budget all pass).
- [ ] CI: `actionlint`, `zizmor`, `pr-title`, `verify`, `gitleaks`, `typos` green on this PR.
- [ ] Reviewer-driven: confirm the workflow appears in the GitHub Actions tab after merge; apply the `breakdown-me` label to a test issue and observe the placeholder comment fires (or, if a Claude Code runner has been wired in the meantime, observe slice PRs).
- [ ] After merge, update issue [[183-v0-6-1-issue-breakdown-track-close-out]]'s Phase 2 checkboxes.

Refs [[183-v0-6-1-issue-breakdown-track-close-out]].

🤖 Generated with [Claude Code](https://claude.com/claude-code)
