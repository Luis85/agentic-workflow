---
number: 424
kind: pull-request
type: pull-request
type_locked: false
title: "feat(cli): add --version / -v flag to specorator CLI"
aliases:
  - "feat(cli): add --version / -v flag to specorator CLI"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/424
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T16:57:59Z
updated_at: 2026-05-09T17:20:59Z
closed_at: 2026-05-09T17:20:57Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T17:20:57Z
merge_commit_sha: 02127ab8778a8715d1ff62dbe7a666d91fa8cc8a
base_ref: develop
head_ref: worktree-feat+418-cli-version-flag
review_count: null
review_comments_count: null
commit_count: null
changed_files: 4
additions: 44
deletions: 14
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/424

Closes [[418-feat-cli-add-real-version-subcommand-to-specorator-cli]].

## Summary

- `specorator --version` prints `specorator v<version>` on stdout, exits 0.
- `-v` alias works identically.
- Version sourced from `package.json#version` via the existing `VERSION` constant.
- Two new contract tests in `tests/scripts/cli.test.ts` (`--version` and `-v`).
- Install docs updated: Step 1 smoke test and Verify section now use `specorator --version` instead of the no-arg banner workaround.
- "Until v0.7.1 ships a dedicated `--version` flag" notes dropped from both `docs/how-to/install-claude-plugin.md` and `docs/superpowers/plans/2026-05-09-plugin-first-install.md`.

## Test plan

- [x] `npx vitest run tests/scripts/cli.test.ts` — 15 tests pass (2 new for `--version` / `-v`).
- [x] `npm run verify` — green.
- [ ] CI green on this PR.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
