---
number: 240
kind: pull-request
type: pull-request
type_locked: false
title: "docs(release): add Immutable Releases pre-condition + recovery rule (#233)"
aliases:
  - "docs(release): add Immutable Releases pre-condition + recovery rule (#233)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/240
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T20:23:57Z
updated_at: 2026-05-02T22:31:30Z
closed_at: 2026-05-02T22:31:28Z
comments_count: 10
events_count: 18
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T22:31:28Z
merge_commit_sha: 8024c0bed3daff7ca6b9fa8004ae3c1ae91d3bd5
base_ref: main
head_ref: docs/release-guide-immutable-precondition
review_count: 9
review_comments_count: 10
commit_count: 11
changed_files: 2
additions: 30
deletions: 1
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/240

## Summary

Prevention **A** and **D** from [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] punch list. Operator-facing docs only — no code or spec changes.

The v0.5.0 publish dispatch hit GitHub's Immutable Releases setting, the operator deleted the failed Release while debugging, and the \`v0.5.0\` tag was permanently burned. The v0.5.1 recovery release ([#236]([[236-chore-v05-bump-to-v0-5-1-recovery-release-233]]), shipped today) put the package back on GitHub Packages but forced a tag bump. This PR documents what would have prevented the cascade.

## A — pre-condition

\`docs/release-operator-guide.md\` §1 "Before you start" gains pre-condition 5:

> **Repo Settings → General → Releases → "Immutable releases" is DISABLED.**

with the cause-and-effect explanation (UI-only beta; \`/repos/{owner}/{repo}\` API does not expose the setting today; readiness check cannot probe it until prevention E lands).

\`docs/specorator-product/operations.md\` §"Deployment And Publishing" mirrors the rule for the broader operator runbook.

## D — never delete an immutable Release

\`docs/release-operator-guide.md\` gains:

- **§6 rollback table** — new row for the immutable-asset-upload failure mode. Three recovery options in order: UI drag-drop, accept asset-less Release, supersede.
- **§7.7** — full recovery procedure with the same three options plus what to do after.
- **§10 "Operator-facing GitHub API errors"** — maps the three \`gh\` API 422 errors operators see during publish (\`tag_name was used by an immutable release\`, \`Cannot upload assets to an immutable release\`, \`release already exists\`) to the recovery sections.

## Why no ADR

The rule is "honour the existing ADR-0020 / SPEC-V05-005 contract", not a new architectural decision. ADR-0020 §Errata already records the related code drift (closed today via [[239-fix-release-relax-tag-at-main-check-to-first-parent-history]] prevention F).

## Test plan

- [x] \`npm run verify\` green locally (25.1s; check:links validated all internal anchors)
- [ ] Reviewer skims §1 pre-condition 5, §6 rollback table, §7.7, and §10 errors table for accuracy against [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] and the v0.5.0 retrospective

Refs [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] prevention A + D.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
