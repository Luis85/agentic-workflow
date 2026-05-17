---
number: 517
kind: pull-request
type: pull-request
type_locked: false
title: "refactor: extract analyzeArtifact shared core from quality-metrics and release-readiness"
aliases:
  - "refactor: extract analyzeArtifact shared core from quality-metrics and release-readiness"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/517
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-14T14:54:31Z
updated_at: 2026-05-14T16:59:24Z
closed_at: 2026-05-14T16:59:21Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: shipped
draft: false
merged: true
merged_at: 2026-05-14T16:59:21Z
merge_commit_sha: 73e63f2733654aeb25a68efddfeba584c9cf6c65
base_ref: develop
head_ref: refactor/issue-377-artifact-analysis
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

Source: https://github.com/Luis85/agentic-workflow/pull/517

## Summary
- Creates `scripts/lib/artifact-analysis.ts` with `analyzeArtifact(filePath): ArtifactReport | null` shared core
- `quality-metrics.ts` uses `hasFrontmatter()` from shared module (eliminates `safeExtractFrontmatter`)
- `release-readiness.ts` gains `analyzeReleaseNotesArtifact()` as second consumer stub (wiring tracked via TODO)
- `completenessScore` uses 0–100 range (DoD said 0.0–1.0; 0–100 chosen for readability — documented in JSDoc)

## Triage
- **Type:** refactor
- **Priority:** normal (Wave 3 of issue [[377-arch-deepening-opportunities-in-scripts-and-sites]])

Partial implementation of [[377-arch-deepening-opportunities-in-scripts-and-sites]] (Wave 3 — artifact-analysis merge)

🤖 Resolved via `/issue:tackle 377` Wave 3
