---
number: 421
kind: pull-request
type: pull-request
type_locked: false
title: "fix(init): warn when no .git found after specorator init"
aliases:
  - "fix(init): warn when no .git found after specorator init"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/421
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-09T16:48:31Z
updated_at: 2026-05-09T17:32:06Z
closed_at: 2026-05-09T17:32:04Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-09T17:32:04Z
merge_commit_sha: 6c8634bc78662968b58896e525c6714c2094d314
base_ref: develop
head_ref: worktree-fix+415-init-git-warn
review_count: null
review_comments_count: null
commit_count: null
changed_files: 8
additions: 228
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/421

## Summary

- \`scripts/init-project.ts\`: adds \`hasGitInTree\` ancestor walk — fixes false \"git init\" warning when \`specorator init\` runs inside a subfolder of an existing repo (Codex P2)
- \`scripts/lib/doctor.ts\`: exports \`projectAnchorCheck\` (fail/warn/pass) as a first-pass gate before other doctor checks
- \`scripts/doctor.ts\`: runs \`projectAnchorCheck\` first; exits early on fail
- \`scripts/cli.ts\`: skips \`findRepoRoot\` for \`doctor\` subcommand (same treatment as \`init\`)
- \`tests/scripts/project-init.test.ts\`: ancestor-git suppression test + doctor CLI integration test
- \`tests/scripts/doctor.test.ts\`: unit tests for \`projectAnchorCheck\` (fail/warn/pass)

## Acceptance criteria

- [x] \`specorator init\` in an empty folder prints a \`Next step: run \`git init\`\` warning when no \`.git\` is found
- [x] Warning is suppressed in \`--dry-run\` mode
- [x] Warning does not appear when \`.git\` already exists in the target folder
- [x] Warning does not appear when \`.git\` exists in an ancestor directory (Codex P2 fix)
- [x] \`specorator doctor\` also flags missing \`.git\` / \`package.json\`

## Test plan

- [x] \`npm run test -- tests/scripts/project-init.test.ts\` → 10/10 pass
- [x] \`npm run check:fast\` → ok

Closes [[415-bug-specorator-quality-metrics-fails-after-specorator-init]]
