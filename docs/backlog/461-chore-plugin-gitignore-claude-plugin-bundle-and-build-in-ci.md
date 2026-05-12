---
number: 461
kind: issue
type: issue
type_locked: false
title: "chore(plugin): gitignore claude-plugin bundle and build in CI instead"
aliases:
  - "chore(plugin): gitignore claude-plugin bundle and build in CI instead"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/461
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T13:39:12Z
updated_at: 2026-05-10T16:40:38Z
closed_at: 2026-05-10T16:40:38Z
comments_count: 2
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
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/461

## Problem

`claude-plugin/specorator/` is a generated artifact committed to source control. Any change to `.claude/skills/`, `.claude/agents/`, or `.claude/commands/` requires a manual `npm run build:claude-plugin` step before committing, or `check:claude-plugin` fails in CI (learned from PR [[460-feat-onboarding-add-specorator-onboard-guided-issue-series]]).

This is a classic generated-artifact anti-pattern: contributors must remember to run a build step, and CI enforces it by diffing committed output — but that means generated files accumulate noise in every PR diff.

## Proposed solution

1. Add `claude-plugin/specorator/` to `.gitignore`.
2. Add `npm run build:claude-plugin` as a pre-step in the CI `verify` job.
3. Add `npm run build:claude-plugin` as a pre-step in the `npm publish` workflow (so the bundle is present in the published package).
4. Remove the `check:claude-plugin` drift check from `npm run verify` (no committed copy to diff against).
5. Update `docs/specorator-product/tech.md` and contributor docs to reflect the new model.

## Trade-offs

| | Current (committed bundle) | Proposed (gitignored, built in CI) |
|---|---|---|
| PR diffs | Noisy — generated changes in every skill/agent/command PR | Clean — only canonical source in diff |
| CI | `check:claude-plugin` diffs committed vs generated | CI builds fresh, publish workflow builds fresh |
| Local dev | Must remember to run `build:claude-plugin` | No manual step needed |
| npm package | Bundle comes from committed files | Bundle generated at publish time |

## Acceptance criteria

- [ ] `claude-plugin/specorator/` in `.gitignore`
- [ ] `npm run build:claude-plugin` runs before `check:claude-plugin` in CI (or check is removed and build is a CI step)
- [ ] `npm run build:claude-plugin` runs before `npm pack` in publish workflow
- [ ] `npm run verify` green locally without committed bundle
- [ ] Published package contains correct bundle contents

## References

- PR [[460-feat-onboarding-add-specorator-onboard-guided-issue-series]] — first time the "forgot to run build" problem surfaced
- `docs/specorator-product/tech.md` — Plugin bundle section (added in PR [[460-feat-onboarding-add-specorator-onboard-guided-issue-series]])
- `scripts/build-claude-plugin.ts` — the build script
- `scripts/check-claude-plugin.ts` — the drift check

🤖 Generated with [Claude Code](https://claude.com/claude-code)
