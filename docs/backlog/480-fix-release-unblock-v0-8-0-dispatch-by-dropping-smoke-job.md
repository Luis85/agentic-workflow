---
number: 480
kind: pull-request
type: pull-request
type_locked: false
title: "fix(release): unblock v0.8.0 dispatch by dropping smoke job permissions override"
aliases:
  - "fix(release): unblock v0.8.0 dispatch by dropping smoke job permissions override"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/480
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T21:31:09Z
updated_at: 2026-05-10T21:36:10Z
closed_at: 2026-05-10T21:36:08Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-10T21:36:08Z
merge_commit_sha: 8bba0a5e70cba888540bbce1a43d0689a50d61e0
base_ref: main
head_ref: fix/release-smoke-permissions
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - kind/pull-request
  - type/pull-request
  - status/shipped
---

Source: https://github.com/Luis85/agentic-workflow/pull/480

## Summary

The v0.8.0-rc.1 dispatch ([run 25639883562](https://github.com/Luis85/agentic-workflow/actions/runs/25639883562)) failed Layer 1 readiness with \`RELEASE_READINESS_WORKFLOW_PERMISSIONS\` because \`jobs.smoke.permissions.contents\` is \`read\` but the readiness check enforces strict equality against the top-level \`contents: write\` (\`scripts/lib/release-readiness.ts\` \`diagnosticsForPermissions\`, line ~852).

Drop the smoke job's \`permissions:\` block so it inherits the top-level \`{ contents: write, attestations: write, id-token: write }\`. The reusable smoke-test workflow is read-only in practice (\`npm pack\` + install + CLI smoke); the inherited write scopes are unused.

## Why this is a fix and not a check change

The release.yml header comment block (lines 53-63) says "job-level overrides may only narrow, never widen", and \`scripts/lib/release-readiness.ts\` line ~775 says "Each job-level block — if present — must also be a subset of the least-privilege set". But the actual implementation in \`diagnosticsForPermissions\` (line ~852) requires \`actual === expected\` for every permission key on every job — not subset, not narrowing. Smoke's \`contents: read\` is therefore a violation under the current check.

Two ways to fix:

1. **(this PR)** Align the workflow with the check — drop the job-level override, smoke inherits top-level.
2. **(follow-up)** Relax the check to allow narrowing (\`read\` for \`write\` is the canonical least-privilege override under GitHub Actions semantics).

Option 1 unblocks v0.8.0 dispatch immediately. Option 2 is a separate PR — the comment block already advertises subset semantics, so the implementation is the bug, not the intent. Filed as follow-up after v0.8.0 ships.

## Test plan

- [x] \`npx vitest run tests/scripts/release-readiness.test.ts\` — 36/36 pass.
- [x] \`npm run check:fast\` — green.
- [x] \`npm run sites:install\` then \`npx vitest run --no-file-parallelism\` — 445/445 pass.
- [ ] CI green on this PR.
- [ ] Post-merge: re-cut/move \`v0.8.0-rc.1\` tag (or cut \`v0.8.0-rc.2\`), then re-dispatch \`release.yml\` with \`--ref v0.8.0-rc.X\` to validate npmjs.com Trusted Publishing (ADR-0044). The earlier dispatch also failed because \`gh workflow run\` defaulted \`--ref\` to \`develop\` (which still has 0.7.0); the next dispatch needs an explicit ref.

## Out of scope

- Relaxing the readiness check to allow subset semantics (follow-up).
- v0.8.0-rc.2 cut + dispatch (handled after this merges).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
