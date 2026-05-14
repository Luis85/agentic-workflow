---
number: 419
kind: pull-request
type: pull-request
type_locked: false
title: "fix(cli): version and -V flags exit 0 instead of unknown subcommand"
aliases:
  - "fix(cli): version and -V flags exit 0 instead of unknown subcommand"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/419
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T16:45:40Z
updated_at: 2026-05-09T17:11:50Z
closed_at: 2026-05-09T17:11:47Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T17:11:47Z
merge_commit_sha: fdbe63a57a53ad3d1a851eeef9f02949b592340e
base_ref: develop
head_ref: fix/version-flag-exit-code
review_count: null
review_comments_count: null
commit_count: null
changed_files: 1
additions: 5
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/419

## Summary

- Add `--version` / `-V` guard in `scripts/cli.ts` before the subcommand lookup, printing `VERSION` and exiting 0
- `--help` and unknown-subcommand paths are unaffected

## Test plan

- [x] `specorator --version` → exits 0, stdout = `0.7.0`
- [x] `specorator -V` → exits 0, stdout = `0.7.0`
- [x] `specorator --help` → exits 0 (unchanged)
- [x] `specorator unknown:cmd` → exits 1 (unchanged)

Closes [[416-bug-specorator-version-exits-with-code-1-unknown-subcommand]].

🤖 Generated with [Claude Code](https://claude.com/claude-code)
