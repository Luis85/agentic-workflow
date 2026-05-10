---
title: Issue-tackle track
folder: docs
description: Opt-in conductor that triages a GitHub issue or PR, scans for open tasks, proposes a resolution path, creates an isolated worktree, guides execution through the appropriate lifecycle stages, and opens a PR.
entry_point: false
---

# Issue-tackle track

Opt-in conductor that activates when the user names a GitHub issue or PR they want to resolve. It starts with triage, checks the local `issues/` mirror alongside GitHub, scans for open tasks, proposes a resolution path matched to the classification, creates an isolated worktree, guides execution through the right lifecycle stages (or a direct fix), and opens a draft PR that closes the issue.

This is a **skill-only track** — it has no new state directory or state machine. It piggybacks on `specs/<slug>/` (when a linked spec exists) and `.worktrees/<slug>/` (per the normal topic-branch convention in `docs/worktrees.md`).

## When to use

- The user says "tackle issue #N", "resolve issue #N", "work on issue #N", "fix issue #N", "tackle PR #N", "resolve PR #N", or invokes `/issue:tackle <N>`.
- At any point in a feature's lifecycle — before a spec exists, mid-workflow, or post-tasks.

Not for:

- Decomposing an issue into multiple parallel draft PRs after `tasks.md` is complete — use `/issue:breakdown` instead.
- Opening an early draft PR from `idea.md` — use `/issue:draft` instead.
- Fixing a specific review finding — use `/review-fix` instead.

## Inputs

- A GitHub issue or PR number.
- `gh` auth (`gh auth status` must succeed).
- Optional: local `issues/<N>-*.md` mirror (consulted first for `spec_slug` and `roadmap_status`).

## Outputs

- One topic branch (`fix/issue-<N>-<slug>` or `feat/issue-<N>-<slug>`) in `.worktrees/issue-<N>-<slug>/`.
- One GitHub draft PR that closes the issue.
- If a spec workflow is involved: updated `specs/<slug>/workflow-state.md` via the dispatched `/spec:*` commands (not written by this conductor directly).

## Flow

```
User: "tackle issue #N" / /issue:tackle <N>
    │
    ▼
Pre-flight
    ├─ gh auth check
    └─ idempotency: .worktrees/issue-<N>-* must not exist
    │
    ▼
Inputs gate (list inputs/ non-recursively)
    │
    ▼
Gather data
    ├─ read issues/<N>-*.md (local mirror — spec_slug, roadmap_status)
    └─ gh issue/pr view <N> (body, labels, state, comments)
    │
    ▼
Check open reviews (Step 2b — PRs only)
    gh api graphql → reviewThreads.isResolved == false
    surface count + paths
    │
    ▼
Triage (Step 3) — classify type, priority, scope, clarity
    AskUserQuestion to confirm or correct
    │
    ▼
Scan for open tasks (Step 4)
    ├─ body checkboxes (- [ ] lines)
    └─ specs/<slug>/tasks.md (if spec linked)
    │
    ▼
Classify situation + propose path (Step 5) — one AskUserQuestion
    ├─ Case A: spec + open tasks → /spec:implement
    ├─ Case B: spec + continuing stage → mapped /spec command (see stage table below)
    ├─ Case C: body tasks, no spec → quick fix or /orchestrate
    └─ Case D: no tasks → type-matched plan (bug/feature/docs/chore/question/security)
    │
    ▼
Worktree setup (Step 7)
    ├─ Issue target: git fetch origin; git worktree add … -b <prefix>/issue-<N>-<slug> origin/<integration-branch>
    ├─ PR target (same-repo): git fetch origin <headRefName>; git worktree add … -b <headRefName> origin/<headRefName>
    └─ PR target (fork): git remote add-or-update fork-pr-<N> <fork-url>; git fetch fork-pr-<N> <headRefName>; git worktree add … -b <headRefName> fork-pr-<N>/<headRefName>  (reuse existing remote on retry — see SKILL.md)
    │
    ▼
Execute (Step 8)
    ├─ Review-fix path (PR target with unresolved threads) → address each thread inline in the same worktree; do NOT dispatch /review-fix (which creates separate worktrees + PRs); push to existing PR branch
    ├─ Case A/B → dispatch mapped /spec command inside worktree
    ├─ Case C quick / Case D narrow fix → tdd-cycle skill
    ├─ Case C full / Case D feature → /spec:start + /orchestrate
    ├─ Case D docs/chore → direct edit + npm run verify
    └─ Case D question → gh issue comment <N> (no PR)
    │
    ▼
Verify + commit + push (Steps 9–10)
    npm run verify
    git commit "fix: …" / "feat: …"  (Closes #<N> in body for issue targets)
    ├─ Issue target: git push -u origin <prefix>/issue-<N>-<slug>; gh pr create --draft
    ├─ PR target (same-repo): git push origin <headRefName>; report existing PR URL
    └─ PR target (fork): git push fork-pr-<N> <headRefName>; report existing PR URL
```

## Triage classification

| Type | Branch prefix | Default execution path |
|---|---|---|
| `bug` | `fix/` | TDD fix directly in worktree |
| `feature` / `enhancement` | `feat/` | Full or Lean spec workflow |
| `docs` | `docs/` | Direct doc edit |
| `chore` | `chore/` | Direct change |
| `question` | — | `gh issue comment`; no PR |
| `security` | `fix/` | TDD fix in worktree; do not disclose publicly |
| `performance` | `fix/` | Benchmark test → fix |
| `unclear` | — | Clarifying question before proceeding |

## Stage-to-command mapping (Case B)

`current_stage` values in `workflow-state.md` do not always match command names 1:1:

| `current_stage` | Command |
|---|---|
| `idea` | `/spec:idea` |
| `research` | `/spec:research` |
| `requirements` | `/spec:requirements` |
| `design` | `/spec:design` |
| `specification` | `/spec:specify` |
| `tasks` | `/spec:tasks` |
| `implementation` | `/spec:implement` |
| `testing` | `/spec:test` |
| `review` | `/spec:review` |
| `release` | `/spec:release` |
| `learning` | `/spec:retro` |

## Idempotency

The conductor refuses to clobber an in-flight worktree. If `.worktrees/issue-<N>-*` already exists, it surfaces the existing worktree path and branch name rather than creating a new one.

## Constraints

- Do not push to `main`, `develop`, or `demo` — topic branch only.
- Do not run `--no-verify` on commits or pushes.
- Do not write to `specs/<slug>/` directly — dispatch the `/spec:*` command and let the stage subagent own the artifact.
- Do not merge the PR automatically — wait for human or autonomous-merge-rule approval per `.claude/memory/feedback_autonomous_merge.md`.
- One issue, one PR — never open more than one PR per tackle run.
- For questions: answer via `gh issue comment`; no code change, no PR.

## References

- Skill: `.claude/skills/tackle-issue/SKILL.md`.
- Command: `.claude/commands/issue/tackle.md` (`/issue:tackle <N>`).
- Branching: `docs/branching.md`.
- Worktrees: `docs/worktrees.md`.
- Verify gate: `docs/verify-gate.md`.
- Issues mirror: `issues/README.md` (per ADR-0031).
- TDD cycle: `.claude/skills/tdd-cycle/SKILL.md`.
- Spec orchestration: `.claude/skills/orchestrate/SKILL.md`.
- Companion tracks: `docs/issue-breakdown-track.md`, `docs/issue-draft-track.md`.
- Review findings: `.claude/skills/review-fix/SKILL.md`.
