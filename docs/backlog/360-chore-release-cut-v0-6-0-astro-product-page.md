---
number: 360
kind: pull-request
type: pull-request
type_locked: false
title: "chore(release): cut v0.6.0 — Astro product page"
aliases:
  - "chore(release): cut v0.6.0 — Astro product page"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/360
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-08T09:35:22Z
updated_at: 2026-05-08T09:38:02Z
closed_at: 2026-05-08T09:38:00Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-08T09:38:00Z
merge_commit_sha: bc91fa2af116cace5fc4bf4005a10d42490b44ca
base_ref: develop
head_ref: chore/release-v0.6.0
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 7
additions: 41
deletions: 18
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/360

## Summary

- Bumps version `0.5.1` -> `0.6.0` across the canonical version-mirror surfaces.
- Finalizes the `[Unreleased] — astro-product-page` CHANGELOG block as `[v0.6.0] — 2026-05-08` and adds an empty `[Unreleased]` stub for the next cycle.
- Headline: Astro 6 static site replaces the hand-maintained `sites/index.html`. Repo-driven landing / tour / tracker / info hub; brand-token bridge from `colors_and_type.css`; dynamic Pages base from `actions/configure-pages`.

Outstanding v0.6 PRs `#176`-`#181` (`feat(v06)`: golden-path proof, cross-tool adapters, hook packs, security review path, adoption profiles, ISO 9001 watch) are deferred to v0.6.1 / v0.7.0.

## Files touched

- `package.json`, `package-lock.json`, `scripts/cli.ts` — version bump
- `README.md` — version badge, status block, roadmap row
- `docs/specorator.md` — header version + status
- `docs/product-brief.md` — frontmatter + roadmap row
- `CHANGELOG.md` — release block finalized + new `[Unreleased]` stub

## Test plan

- [x] `npm run verify` green locally on this commit
- [ ] CI green on this PR
- [ ] After merge: open `develop -> main` promotion PR (per `docs/branching.md`)
- [ ] After main merge: tag `v0.6.0` on main, push tag
- [ ] After tag: open `chore/promote-demo` PR (main -> demo, fast-forward)
- [ ] `pages.yml` fires on demo push -> https://luis85.github.io/agentic-workflow/

🤖 Generated with [Claude Code](https://claude.com/claude-code)
