---
number: 361
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): promote develop -> main for v0.6.0"
aliases:
  - "chore(release): promote develop -> main for v0.6.0"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/361
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T09:38:34Z
updated_at: 2026-05-08T10:37:47Z
closed_at: 2026-05-08T10:37:47Z
comments_count: 0
events_count: 2
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T10:37:47Z
merge_commit_sha: afd5cb728895d4e62fa80a6a315ff893d72f7d8c
base_ref: main
head_ref: develop
review_count: 2
review_comments_count: 2
commit_count: 185
changed_files: 255
additions: 39697
deletions: 9850
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/361

## Summary

Standard `develop -> main` promotion PR per `docs/branching.md` Shape B. Carries the v0.6.0 release commit (`d9550c8`) and every PR merged into develop since the last main promotion.

Headline: Astro 6 product page replaces the hand-maintained `sites/index.html`. Repo-driven sections, brand-token bridge, dynamic Pages base from `actions/configure-pages`.

## Test plan

- [ ] CI green on this PR
- [ ] After merge: tag `v0.6.0` on main locally, push tag
- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)
- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/

🤖 Generated with [Claude Code](https://claude.com/claude-code)
