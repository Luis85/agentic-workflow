---
number: 425
kind: issue
type: bug
type_locked: false
title: "bug(agents): Opus-model subagents hard-fail on subscription plans without Opus access"
aliases:
  - "bug(agents): Opus-model subagents hard-fail on subscription plans without Opus access"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/425
author: Luis85
labels:
  - bug
milestone: null
assignees: []
created_at: 2026-05-09T17:18:50Z
updated_at: 2026-05-09T18:53:50Z
closed_at: 2026-05-09T18:53:50Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - bug
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/425

## Problem

Three subagents hardcode `model: opus` in their frontmatter:

| Agent | Stage | File |
|---|---|---|
| `architect` | Stage 4–5 (Design / Spec) | `.claude/agents/architect.md` |
| `dev` | Stage 7 (Implementation) | `.claude/agents/dev.md` |
| `reviewer` | Stage 9 (Review) | `.claude/agents/reviewer.md` |

When a user's subscription plan does not include Claude Opus (e.g., Pro plan limited to Sonnet, or a plan without the 1M-context Opus variant), invoking any of these agents throws a hard error instead of degrading gracefully. This blocks the entire lifecycle at three of the most critical stages.

## Impact

- Users on Sonnet-tier subscriptions cannot complete Stage 5 (Specification), Stage 7 (Implementation), or Stage 9 (Review) — the core delivery pipeline fails.
- The error surfaces as a Claude Code API error, not a Specorator-level message, making it hard to diagnose.
- No workaround exists without manually editing agent frontmatter.

## Expected behaviour

Running on a subscription without Opus access should either:
1. **Downgrade** the invoked model to the best available (e.g. Sonnet) and warn the user; or
2. **Respect a user-level model cap** declared in `.claude/settings.json` or an env var (e.g. `SPECORATOR_MODEL_CAP=sonnet`), applying it as an upper bound to any agent's `model:` field at dispatch time.

Option 1 is simpler but silent. Option 2 is explicit and preserves the Opus preference for users who have it.

## Acceptance criteria

- [ ] A user without Opus access can complete Stage 5, 7, and 9 without a hard error.
- [ ] The downgrade/cap mechanism is documented (README or `docs/`).
- [ ] Existing Opus users are not affected — Opus is still selected when available.
- [ ] No agent `.md` file needs to be edited manually by the user.

## Possible approaches

### A — User-level model-cap env var
Add `SPECORATOR_MODEL_CAP` support in `scripts/cli.ts`. Before spawning any subagent, clamp the resolved model to `≤ cap`. Agents keep `model: opus`; the runtime overrides when needed.

### B — Tiered alias in frontmatter
Replace `model: opus` with `model: best` (or similar). The harness maps `best → opus` when available, `best → sonnet` otherwise, based on a capability probe or env var.

### C — settings.json override
Claude Code already supports a `model` override via `Agent` tool call. Add a project-level `agentModel` field in `.claude/settings.json` that overrides agent frontmatter at orchestration time. Users set it once; all dispatches respect it.

## Notes

- All other agents (`analyst`, `pm`, `qa`, `planner`, etc.) already use `model: sonnet` and are unaffected.
- The agent tool's `model` parameter can override frontmatter at call time — conductor skills that invoke agents via the `Agent` tool can thread a model override through without touching the `.md` files.
