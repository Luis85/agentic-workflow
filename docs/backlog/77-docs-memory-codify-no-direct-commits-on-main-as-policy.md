---
number: 77
kind: pull-request
type: pull-request
type_locked: false
title: "docs(memory): codify no direct commits on main as policy"
aliases:
  - "docs(memory): codify no direct commits on main as policy"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/77
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T23:21:16Z
updated_at: 2026-04-29T06:19:45Z
closed_at: 2026-04-29T06:19:43Z
comments_count: 0
events_count: 4
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-29T06:19:43Z
merge_commit_sha: e13a72b65db6a363998ae7bb288f08f45d41aad4
base_ref: main
head_ref: docs/branch-policy
review_count: 2
review_comments_count: 2
commit_count: 2
changed_files: 4
additions: 61
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/77

## Summary

Codify "no direct commits on \`main\` / \`develop\`" as repo-wide policy across all three governance surfaces. Triggered by accidentally landing 4 local commits on \`main\` during the Obsidian UI layer brainstorm and having to extract them onto a topic branch.

## What changed

- **New** \`.claude/memory/feedback_no_main_commits.md\` — feedback memory: rule, why (push deny is a backstop not the gate; bots key off integration branch; reviewer line anchors break when work moves later), how to apply, and the recovery path if work accidentally lands on \`main\`.
- \`.claude/memory/MEMORY.md\` — new bullet under Workflow rules pointing at the new feedback file.
- \`docs/branching.md\` — promoted the rule to **[[1-spec-kit-v0-1-agentic-sdlc-workflow-foundation]]** in the rules list, ahead of "one concern per branch".
- \`AGENTS.md\` — operating-rules block leads with the no-main-commits rule, then the existing branch-per-concern + verify-before-push rule.

## Test plan

- [ ] \`npm run check:frontmatter\` exits 0 (no frontmatter changes).
- [ ] \`.claude/settings.json\` push deny on \`main\` / \`develop\` remains in place — this PR strengthens documentation, not enforcement.
- [ ] Memory edit ships alone, per the \`feedback_memory_edits.md\` "memory edits are docs-only" rule.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
