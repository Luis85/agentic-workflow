---
number: 485
kind: pull-request
type: pull-request
type_locked: false
title: "docs(install): add empty-folder verify steps for v0.8.0 install paths"
aliases:
  - "docs(install): add empty-folder verify steps for v0.8.0 install paths"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/485
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T22:34:20Z
updated_at: 2026-05-11T12:20:47Z
closed_at: 2026-05-11T12:20:44Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-11T12:20:44Z
merge_commit_sha: de794070041920054f62ecb3333b3b80007fd968
base_ref: develop
head_ref: docs/install-verify-section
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

Source: https://github.com/Luis85/agentic-workflow/pull/485

## Summary

Extend \`docs/how-to/install-claude-plugin.md\` § Verify with a hands-on \"end-to-end test in an empty folder\" subsection so adopters and the next release operator can self-validate v0.8.0 install paths independently.

Two paths, each exercising an independent half of the v0.8.0 surface:

1. **CLI install (npm package)** — \`npm install -g specorator\` + \`specorator --version\` + \`specorator init --dry-run\`. Plus a one-liner to read the published tarball's sigstore provenance attestation.
2. **Claude Code plugin install (marketplace + orphan dist branch)** — \`/plugin marketplace add Luis85/agentic-workflow\` + \`/plugin install specorator@specorator-marketplace\`. This is the end-to-end test for the orphan \`dist/claude-plugin\` branch (\`git-subdir\` marketplace source per ADR-0043).

## Why

After the v0.8.0 release cycle, the new install surface relies on:

- npmjs.com Trusted Publishing (ADR-0044, restoring ADR-0040 path)
- orphan \`dist/claude-plugin\` branch (ADR-0043)

Both are silent until something asks for them. A documented test sequence in an empty folder gives the operator a fast post-publish smoke test and gives downstream adopters a self-validation path after any marketplace or registry config change.

## Note on ADR-0044 link

ADR-0044 landed on \`main\` via the v0.8.0 promotion ([[482-chore-release-cut-v0-8-0-final-tp-validated-via-rc-1]]) but has not yet backmerged into \`develop\` ([[483-chore-backmerge-main-into-develop-after-v0-8-0-release]] still open). The doc cross-link uses an absolute GitHub URL pointing at \`main\` until the backmerge lands. \`check:links\` is green.

## Test plan

- [x] \`npm run check:links\` — green.
- [x] \`npm run check:obsidian\` — green.
- [x] \`npm run check:frontmatter\` — green.
- [ ] CI green on this PR.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
