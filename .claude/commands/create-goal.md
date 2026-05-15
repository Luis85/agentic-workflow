---
description: Run a focused goal-design interview and save the result to docs/goals/<slug>.md. Wraps the create-goal skill.
argument-hint: "[goal-slug]"
allowed-tools: [Read, Edit, Write, Bash, AskUserQuestion]
model: sonnet
---

# /create-goal

Design a well-formed goal for a long-running Claude Code session.

## Inputs

- `$1` — (optional) goal slug, e.g. `redesign-auth-flow`

## Procedure

Invoke the [`create-goal`](../skills/create-goal/SKILL.md) skill with `$1` as the goal slug (if supplied).

The skill will:

1. Read project context (`CLAUDE.md`, `AGENTS.md`, any active `specs/<slug>/workflow-state.md`) before asking questions.
2. Run a grill-style elicitation interview (one question at a time, recommended answers throughout, ≤10 questions).
3. Write `docs/goals/<slug>.md` from `templates/goal-template.md`.
4. Report the artifact path and the stop-hook condition string.
5. Offer to activate the goal via `/goal <condition>` — requires explicit user confirmation.

## What makes a good goal condition

The `/goal` evaluator reads the conversation transcript, not external state. A well-formed condition:

- Names a concrete verifiable outcome ("npm test exits 0 and git status is clean")
- Stacks multiple checks with AND
- Includes a turn bound for long sessions ("or stop after 20 turns")
- Avoids vague language ("everything is done", "the feature works")

See [`docs/goals/README.md`](../../docs/goals/README.md) for the goal file conventions.
