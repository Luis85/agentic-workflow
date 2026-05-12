---
number: 418
kind: issue
type: issue
type_locked: false
title: "feat(cli): add real --version subcommand to specorator CLI"
aliases:
  - "feat(cli): add real --version subcommand to specorator CLI"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/418
author: Luis85
labels:
  - enhancement
  - area:scripts
  - P2
milestone: null
assignees: []
created_at: 2026-05-09T16:38:37Z
updated_at: 2026-05-09T17:20:58Z
closed_at: 2026-05-09T17:20:58Z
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
  - enhancement
  - area:scripts
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/418

## Problem

The `specorator` CLI (v0.7.0) does not recognise `--version` as a subcommand. Running `specorator --version` exits 1 and prints the usage banner. The version is shown in the banner header (`specorator v0.7.0 — Specorator workflow CLI`), but the canonical \`<tool> --version\` UX does not work and aborts \`set -e\` shells.

PR [[410-docs-install-lead-with-plugin-first-install-path]] noticed and worked around this in install docs by switching the smoke test to \`specorator\` (no args), which prints the banner and exits 0. The workaround is documented in `docs/how-to/install-claude-plugin.md`.

## What to do

Add a `--version` global flag handler to `scripts/cli.ts` so that:

- `specorator --version` prints the version (e.g. `0.7.0` or `specorator v0.7.0`) on stdout.
- Exit code 0.
- Compatible with `set -e` shell scripts.
- `specorator -v` works the same way (optional).

Source the version from `package.json#version` so it stays in sync.

## Acceptance

- [ ] `specorator --version` prints version, exits 0.
- [ ] CLI contract test (`tests/scripts/cli.test.ts`) covers `--version`.
- [ ] Update install docs (`docs/how-to/install-claude-plugin.md` lines 18-19 and 81-83) and the plan file (`docs/superpowers/plans/2026-05-09-plugin-first-install.md`) to use `specorator --version` instead of the no-arg banner workaround.
- [ ] Drop the "until v0.7.1 ships a dedicated --version flag" notes from those docs once the flag lands.

## References

- PR [[410-docs-install-lead-with-plugin-first-install-path]] added the no-arg-banner workaround to install docs.
- Codex P2 reviews on PR [[410-docs-install-lead-with-plugin-first-install-path]] (rounds 1 + 2) flagged the broken `--version` UX repeatedly.
