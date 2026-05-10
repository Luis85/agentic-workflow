---
number: 25
kind: pull-request
type: pull-request
type_locked: false
title: Convert additional workflow diagrams to Mermaid
aliases:
  - Convert additional workflow diagrams to Mermaid
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/25
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T16:23:14Z
updated_at: 2026-04-28T16:25:20Z
closed_at: 2026-04-28T16:25:18Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T16:25:18Z
merge_commit_sha: 1e28a634b0aa5a1577d3dbd45aa9f0ce93b7d561
base_ref: main
head_ref: docs/convert-more-mermaid-diagrams
review_count: 0
review_comments_count: 0
commit_count: 1
changed_files: 5
additions: 113
deletions: 91
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/25

## Summary
- Convert README discovery/lifecycle overview diagrams to Mermaid
- Convert project-track relationship and lifecycle state diagrams to Mermaid
- Convert the sales-cycle deal state machine to Mermaid
- Convert traceability chain diagrams in `docs/traceability.md` and `memory/constitution.md` to Mermaid

## Repo review notes
- Scanned Markdown fenced blocks and box-drawing/arrow patterns across the repo
- Left directory trees, CLI snippets, YAML examples, and output examples as code blocks because Mermaid would reduce readability
- PR [[24-fix-workflow-mermaid-diagrams]] already handled `docs/specorator.md` and `docs/workflow-overview.md`; this PR targets the next clear candidates

## Verification
- Local Markdown link scan passed, excluding the known generated-template-relative `templates/discovery-frame-template.md` link
- Confirmed targeted old ASCII process/state diagrams no longer appear in the edited files
- Mermaid parser validation via `npx -p mermaid` is still blocked locally by npm `ECOMPROMISED: Lock compromised`, so parser execution did not run
