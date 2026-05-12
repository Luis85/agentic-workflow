---
number: 38
kind: pull-request
type: pull-request
type_locked: false
title: "chore(ci): bump GitHub Actions to Node 24-compatible majors"
aliases:
  - "chore(ci): bump GitHub Actions to Node 24-compatible majors"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/38
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T19:26:01Z
updated_at: 2026-04-28T19:40:31Z
closed_at: 2026-04-28T19:40:29Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T19:40:29Z
merge_commit_sha: f8da25fd8500d764599aecad2df1f5d0c025a698
base_ref: main
head_ref: chore/bump-action-versions
review_count: 1
review_comments_count: 1
commit_count: 2
changed_files: 2
additions: 7
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/38

## Summary
- Bump action majors so workflows run on Node.js 24 ahead of the GitHub-forced migration on 2026-06-02 (Node 20 actions are deprecated, removed from runners 2026-09-16).
- Bump user Node runtime in `verify.yml` from 20 to 24. `package.json` engines `>=20` still satisfied.

### Changes
**`.github/workflows/pages.yml`**
- `actions/checkout@v4` → `@v6`
- `actions/upload-pages-artifact@v3` → `@v5`
- `actions/deploy-pages@v4` → `@v6`
- `actions/configure-pages@v5` already latest

**`.github/workflows/verify.yml`**
- `actions/checkout@v4` → `@v6`
- `actions/setup-node@v4` → `@v6`
- `node-version: 20` → `24`

## Test plan
- [x] Verify gate green locally (`npm run verify`)
- [ ] CI verify workflow green on this PR
- [ ] After merge: pages workflow run succeeds and `https://luis85.github.io/agentic-workflow/` returns 200 with no Node 20 deprecation annotation

🤖 Generated with [Claude Code](https://claude.com/claude-code)
