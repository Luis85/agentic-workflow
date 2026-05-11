---
number: 467
kind: pull-request
type: pull-request
type_locked: false
title: "docs(plugin): document marketplace install constraint"
aliases:
  - "docs(plugin): document marketplace install constraint"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/467
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T15:18:51Z
updated_at: 2026-05-10T16:40:39Z
closed_at: 2026-05-10T16:40:37Z
comments_count: 1
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-10T16:40:37Z
merge_commit_sha: d206d3f50aaec047bc83d6937f0da6f85415b65d
base_ref: develop
head_ref: chore/issue-461-gitignore-claude-plugin
review_count: null
review_comments_count: null
commit_count: null
changed_files: 1
additions: 19
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/467

## Summary

Adds a Plugin bundle section to `docs/specorator-product/tech.md` explaining why `claude-plugin/specorator/` stays tracked in git despite being a generated artifact.

The marketplace install path (`/plugin marketplace add Luis85/agentic-workflow`) reads `.claude-plugin/marketplace.json` from `main` and fetches files directly from `claude-plugin/specorator/`. Claude Code does NOT run `npm run build:claude-plugin` for marketplace consumers, so gitignoring the bundle would ship a non-functional plugin.

This PR was originally scoped to close [[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]] by gitignoring the bundle. Codex P1 ([[467-docs-plugin-document-marketplace-install-constraint]]#discussion_r3215150958) flagged the architectural conflict, and the gitignore work was reverted in e83b621 / e98bb0d. The repo state is now byte-equal to develop except for the tech.md doc addition.

[[461-chore-plugin-gitignore-claude-plugin-bundle-and-build-in-ci]] stays open — fixing it requires re-architecting the install path (separate release branch, tag-bound artifact, or external distribution channel). That needs an ADR and a follow-up issue (to be filed).

## Triage

- **Type:** docs
- **Priority:** normal

## Test plan

- [x] `npm run check:claude-plugin` (structural + drift) green
- [x] `npm run check:links` green
- [x] CI verify green

🤖 Resolved via \`/issue:tackle 461\` (loop reached round 5; reverted on architectural finding; doc-only ship)
