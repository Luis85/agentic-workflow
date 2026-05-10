---
description: Triage a GitHub issue or PR, scan for open tasks, propose a resolution plan, create an isolated worktree, guide execution through the appropriate workflow stages, and open a PR when there is something new to add.
argument-hint: <issue-or-pr-number>
allowed-tools: [Agent, AskUserQuestion, Read, Edit, Write, Bash, Grep, Glob]
model: sonnet
---

# /issue:tackle

Triage and resolve GitHub issue or PR #$ARGUMENTS end-to-end.

Run the `tackle-issue` skill (`.claude/skills/tackle-issue/SKILL.md`) against issue or PR #$ARGUMENTS. The skill is the brain; this command is the entry point.

The skill:

1. **Triages** the issue or PR — classifies type, priority, scope, and clarity before any work begins.
2. **Scans for open tasks** — checks body checkboxes and any linked `specs/<slug>/tasks.md`.
3. **Proposes a resolution path** matched to the triage output (bug fix, feature workflow, docs edit, question answer, etc.).
4. **Creates an isolated worktree** at `.worktrees/issue-<N>-<slug>` on a fresh topic branch.
5. **Guides execution** — dispatches the right `/spec:*` command, TDD cycle, or direct edit depending on the chosen path.
6. **Verifies and opens a PR** that references and closes the issue.

Re-runs are safe: the skill checks for an existing `.worktrees/issue-<N>-*` directory and refuses to clobber a prior in-flight tackle.

See `.claude/skills/tackle-issue/SKILL.md` for the full methodology.
