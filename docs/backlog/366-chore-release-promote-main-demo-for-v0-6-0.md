---
number: 366
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): promote main -> demo for v0.6.0"
aliases:
  - "chore(release): promote main -> demo for v0.6.0"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/366
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T10:38:44Z
updated_at: 2026-05-08T12:20:53Z
closed_at: 2026-05-08T12:20:53Z
comments_count: 0
events_count: 5
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T12:20:53Z
merge_commit_sha: 34fba765a95155dcf67def99b69d70e2665ffb2b
base_ref: demo
head_ref: main
review_count: 3
review_comments_count: 4
commit_count: 247
changed_files: 308
additions: 46066
deletions: 9862
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/366

## Summary

Standard `main -> demo` promotion PR per `docs/branching.md` Shape B. Fast-forward `demo` to the v0.6.0 tagged commit on `main` (`afd5cb7`) so GitHub Pages serves the new Astro product page.

Maintainer is the sole bypass actor in the `demo` ruleset, so this PR can be merged via the GitHub UI without a PAT.

On merge, `pages.yml` fires on push to `demo` and deploys via OIDC to https://luis85.github.io/agentic-workflow/.

## Verification post-deploy

- [ ] HTTP 200 on https://luis85.github.io/agentic-workflow/
- [ ] All four sections render: landing, product tour, feature tracker, info hub
- [ ] Status pill shows `v0.6.0 · Active`
- [ ] Brand tokens applied (no FOUC, fonts loaded)
- [ ] Lighthouse LCP <= 2.5s
- [ ] axe-core 0 WCAG 2.1 AA violations against deployed URL

🤖 Generated with [Claude Code](https://claude.com/claude-code)
