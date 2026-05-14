---
number: 483
kind: pull-request
type: pull-request
type_locked: false
title: "chore: backmerge main into develop after v0.8.0 release"
aliases:
  - "chore: backmerge main into develop after v0.8.0 release"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/483
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T22:27:08Z
updated_at: 2026-05-10T22:44:01Z
closed_at: 2026-05-10T22:43:59Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-10T22:43:59Z
merge_commit_sha: e3eedb6d305de293fae416136bfc6cee9c129561
base_ref: develop
head_ref: chore/backmerge-main-to-develop-v0.8.0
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

Source: https://github.com/Luis85/agentic-workflow/pull/483

## Summary

Backmerge main into develop after the v0.8.0 release dispatch ([run 25641268853](https://github.com/Luis85/agentic-workflow/actions/runs/25641268853)) so develop's \`package.json\` and surface files catch up to the released state. Standard post-release housekeeping per [ADR-0020](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0020-v05-release-branch-strategy.md).

## What landed on main since v0.7.0

| PR | Subject |
|---|---|
| [[477-feat-plugin-distribute-bundle-from-dist-claude-plugin-via]] | feat(plugin): orphan \`dist/claude-plugin\` distribution via \`git-subdir\` |
| [[478-chore-release-promote-v0-8-0-to-main]] | chore(release): promote v0.8.0 to main |
| [[479-chore-release-cut-v0-8-0-rc-1-trusted-publishing-smoke-test]] | chore(release): cut v0.8.0-rc.1 — TP smoke test |
| [[480-fix-release-unblock-v0-8-0-dispatch-by-dropping-smoke-job]] | fix(release): drop smoke job permissions override |
| [[481-fix-release-pass-tag-next-when-publishing-a-pre-release]] | fix(release): pass \`--tag next\` when publishing a pre-release |
| [[482-chore-release-cut-v0-8-0-final-tp-validated-via-rc-1]] | chore(release): cut v0.8.0 final (TP validated via rc.1) |

The branch is fast-forward — develop has zero commits ahead of main (everything from develop got promoted into main via [[478-chore-release-promote-v0-8-0-to-main]], then four release fixes landed on main only).

## Released state

- npm: \`specorator@0.8.0\` (latest), \`specorator@0.8.0-rc.1\` (next), sigstore provenance attestation on both.
- GitHub Release: \`v0.8.0\` (stable, 987 kB tarball asset).
- \`dist/claude-plugin\` orphan branch: live, rebuilt by \`.github/workflows/publish-claude-plugin.yml\` on every push to main.
- npmjs.com Trusted Publishing: restored (ADR-0044), \`NPM_TOKEN\` repo secret decommissioned.

## Test plan

- [ ] CI green on this PR (develop's CI surface).
- [ ] After merge: \`npm view specorator dist-tags\` still shows \`latest: 0.8.0\`, untouched.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
