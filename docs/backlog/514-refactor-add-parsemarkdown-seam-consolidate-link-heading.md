---
number: 514
kind: pull-request
type: pull-request
type_locked: false
title: "refactor: add parseMarkdown seam — consolidate link/heading extraction"
aliases:
  - "refactor: add parseMarkdown seam — consolidate link/heading extraction"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/514
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-14T12:32:31Z
updated_at: 2026-05-14T12:43:58Z
closed_at: 2026-05-14T12:43:56Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-14T12:43:56Z
merge_commit_sha: e8371b792ed8da9258129bb205023168247dc6e6
base_ref: develop
head_ref: refactor/issue-377-markdown-seam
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

Source: https://github.com/Luis85/agentic-workflow/pull/514

## Summary
- Introduces `scripts/lib/markdown-parser.ts` with `parseMarkdown(text) → MarkdownDoc`
- Refactors `markdown-links.ts` `collectAnchors` to use `parseMarkdown` (removes duplicate heading-regex loop)
- Refactors `quality-metrics.ts` `collectEarsCoverage` to use `parseMarkdown(text).body` (strips frontmatter before scanning, preventing YAML key-name false matches)
- Adds `tests/scripts/markdown-parser.test.ts` with 11 tests — unit coverage + live consumer verification for both production consumers
- Regenerates `docs/scripts/` for the new module

## Triage
- **Type:** refactor
- **Priority:** normal
- Part of [[377-arch-deepening-opportunities-in-scripts-and-sites]]

🤖 Implemented via issue-377 plan
