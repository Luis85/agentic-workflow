---
number: 132
kind: pull-request
type: pull-request
type_locked: false
title: "chore(tokens): factor state-file section semantics from templates"
aliases:
  - "chore(tokens): factor state-file section semantics from templates"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/132
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-01T12:03:44Z
updated_at: 2026-05-01T12:07:47Z
closed_at: 2026-05-01T12:07:45Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-01T12:07:45Z
merge_commit_sha: 4e687454b07ae54db67c2a8e5c751ce5ade81fd9
base_ref: main
head_ref: chore/templates-dedupe
review_count: 0
review_comments_count: 0
commit_count: 2
changed_files: 5
additions: 29
deletions: 37
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/132

## Summary
- Extract shared explanatory prose for \`Skips\` / \`Blocks\` / \`Hand-off notes\` / \`Open clarifications\` into \`templates/_shared/state-file-sections.md\`.
- Touched 4 state templates (workflow, discovery, stock-taking, deal). Each keeps the section *headings* (validated by \`check:specs\`); the per-section guidance lives once in the shared file.
- Other state templates (project, roadmap, quality, scaffolding, portfolio) already terse — left alone.

## Honest scope vs plan target
The original Chunk 7 named a 178 KB → 130 KB target via shared template snippets. **That target was unrealistic given Markdown's lack of native \`include\` support.** Top "duplicated" content turned out to be:
- \`## Quality gate\` (× 32) — checklists with content-varying items per template, not factor-able.
- \`## Stakeholders\`, \`## Risks\`, \`## Constraints\` tables — cell content per template, not prose.
- State-file section guidance — genuinely shared, factored here.

This PR delivers the genuinely-shared piece. ~200–500 bytes per template; one source of truth for state-file conventions going forward.

## Plan reference
Chunk 7 of \`docs/superpowers/plans/2026-05-01-token-budget-cleanup.md\`.

## Test plan
- [x] \`npm run verify\` green locally.
- [x] \`check:specs\` passes — section headings preserved in each state template.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
