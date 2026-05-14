---
number: 484
kind: pull-request
type: pull-request
type_locked: false
title: "docs(memory): capture release-dispatch gotchas from v0.8.0 cycle"
aliases:
  - "docs(memory): capture release-dispatch gotchas from v0.8.0 cycle"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/484
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T22:28:59Z
updated_at: 2026-05-11T12:27:14Z
closed_at: 2026-05-11T12:27:11Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-11T12:27:11Z
merge_commit_sha: adb5edcf93ff7810994bcb0092032e1cec134c06
base_ref: develop
head_ref: chore/memory-v0.8.0-release-lessons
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

Source: https://github.com/Luis85/agentic-workflow/pull/484

## Summary

Add a feedback memory entry documenting four release-dispatch gotchas that surfaced during the v0.8.0 cycle. Five dispatch attempts to validate npmjs.com Trusted Publishing end-to-end; each failure was a different gate, none obvious if not seen before.

## Memory entry

[\`.claude/memory/feedback_release_dispatch.md\`](https://github.com/Luis85/agentic-workflow/blob/chore/memory-v0.8.0-release-lessons/.claude/memory/feedback_release_dispatch.md):

1. **\`gh workflow run\` defaults \`--ref\` to the default branch (develop), not main.** Layer 1 readiness sees stale \`package.json#version\` from develop and fails with \`RELEASE_READINESS_VERSION_MISMATCH\`. Fix: always pass \`--ref v<X.Y.Z>\`.
2. **\`npm publish\` refuses to default a semver prerelease to \`latest\`.** Fails closed with \"You must specify a tag using --tag when publishing a prerelease version\". Fix: parametrize publish step on \`inputs.prerelease\`, add \`--tag next\` when true.
3. **\`scripts/lib/release-readiness.ts\` enforces strict equality on job-level permissions.** Header comments say narrowing is OK; implementation is exact-match. Fix until check is relaxed: omit job-level \`permissions:\` blocks entirely.
4. **npmjs.com Trusted Publishing 404s on PUT when any of the four subject-claim fields mismatch.** The Environment field is optional in the npmjs.com UI but mandatory when the workflow scopes to a deployment environment. Fix: populate all four fields exactly.

\`MEMORY.md\` index gets a one-line bullet linking the new entry.

## Why a separate PR

Per [\`feedback_memory_edits.md\`](https://github.com/Luis85/agentic-workflow/blob/develop/.claude/memory/feedback_memory_edits.md): memory edits ride their own PR with no changeset, not bundled with code.

## Test plan

- [ ] CI green on this PR (no code surface).
- [ ] Next release operator (human or agent) follows the dispatch checklist at the bottom of the memory entry.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
