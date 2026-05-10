---
number: 39
kind: pull-request
type: pull-request
type_locked: false
title: "docs(how-to): fill 9 planned stubs to MVP quality"
aliases:
  - "docs(how-to): fill 9 planned stubs to MVP quality"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/39
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:30:52Z
updated_at: 2026-04-28T19:47:03Z
closed_at: 2026-04-28T19:47:01Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T19:47:01Z
merge_commit_sha: bbe92492ac3bcfe71c8fa2e8e68d6055f062db10
base_ref: main
head_ref: docs/fill-stub-recipes
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 10
additions: 143
deletions: 100
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/39

## Summary

Every 🚧 planned stub introduced in [[35-docs-add-user-facing-di-taxis-documentation-layer]] is now a full, runnable recipe. The 14-recipe how-to surface is complete for v0.2.

Filled (each follows the standard recipe shape — Goal / When to use / Prerequisites / Steps / Verify / Related):

| Recipe | What it covers |
|--------|----------------|
| [skip-discovery](docs/how-to/skip-discovery.md) | go straight to `/spec:idea` and document the skip |
| [customize-agent-permissions](docs/how-to/customize-agent-permissions.md) | per-agent frontmatter vs project-wide `settings.json` |
| [adapt-steering](docs/how-to/adapt-steering.md) | walk every steering file, replace placeholders |
| [trace-failing-test](docs/how-to/trace-failing-test.md) | TEST → T → REQ chain walk to find the defect layer |
| [switch-ai-tool](docs/how-to/switch-ai-tool.md) | continue a feature in Codex / Cursor / Aider |
| [run-retrospective](docs/how-to/run-retrospective.md) | `/spec:retro` flow + accepted-amendment follow-ups |
| [authorize-destructive-release](docs/how-to/authorize-destructive-release.md) | scope, approve, log, execute under Article IX |
| [bootstrap-operational-bot](docs/how-to/bootstrap-operational-bot.md) | eight-section shape + dry-run + cron |
| [migrate-to-specorator](docs/how-to/migrate-to-specorator.md) | Stock-taking first, then scaffold + dogfood + retro |

[`docs/how-to/README.md`](docs/how-to/README.md) is re-organised — the 14 recipes are now grouped by intent (onboarding/configuration, day-to-day workflow, quality and release, tooling/extensibility) rather than by MVP-vs-planned status. The "Stubs older than 90 days…" promotion-cadence note is dropped because there are no stubs left to age out.

## Test plan

- [x] `npm run verify` green locally — links, ADR index, command inventories, script docs, frontmatter, spec state, traceability all pass.
- [x] Every filled recipe contains all required headings (Goal, When to use, Prerequisites, Steps, Verify, Related).
- [x] No section other than `## Steps` exceeds two sentences in any filled recipe.
- [x] No theory or rationale in recipe bodies; *why*-content is linked, not duplicated.
- [x] No new files added under `docs/` — this PR only edits existing files, so the hub-drift trigger does not fire (per the PROMPT.md rule clarified in [[35-docs-add-user-facing-di-taxis-documentation-layer]]).

## Out of scope

- Live tutorial validation (deferred to a separate branch as agreed).
- Recipes beyond the original 9 stubs.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
