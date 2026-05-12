---
number: 422
kind: issue
type: bug
type_locked: false
title: "bug: npm run quality:metrics in agents/skills breaks in plugin-installed downstream projects"
aliases:
  - "bug: npm run quality:metrics in agents/skills breaks in plugin-installed downstream projects"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/422
author: Luis85
labels:
  - bug
  - area:scripts
  - P2
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-09T16:53:51Z
updated_at: 2026-05-09T17:51:10Z
closed_at: 2026-05-09T17:51:10Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - bug
  - area:scripts
  - P2
  - track:specorator-improvement
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/422

## Problem

Issue [[414-bug-quality-status-skill-invokes-npm-run-quality-metrics]] captures the \`/quality:status\` skill invoking \`npm run quality:metrics\` instead of \`specorator quality:metrics\`. The bug is systemic — the same wrong invocation appears in **4 agents and 2 skills**:

**Skills:**
- \`.claude/skills/quality-metrics/SKILL.md\` — all 5 command examples use \`npm run quality:metrics\`
- \`.claude/skills/quality-assurance/SKILL.md\` — line 87

**Agents:**
- \`.claude/agents/qa.md\` — lines 37, 54
- \`.claude/agents/retrospective.md\` — line 52 (two invocations)
- \`.claude/agents/reviewer.md\` — lines 54, 67
- \`.claude/agents/release-manager.md\` — line 40

In the template repo itself \`npm run quality:metrics\` works because the root \`package.json\` defines the script. In downstream plugin-installed projects (e.g. \`specorator init\`) there is no such script — agents and skills must use \`specorator quality:metrics\` instead.

## Impact

All quality-check touchpoints in the **qa → reviewer → release-manager → retrospective** pipeline produce command-not-found errors in plugin-installed projects.

## What to do

Replace every \`npm run quality:metrics\` occurrence in the above files with \`specorator quality:metrics\`.

Do the same pass for any other \`npm run <specorator-subcommand>\` patterns to avoid recurrence.

## References

- [[414-bug-quality-status-skill-invokes-npm-run-quality-metrics]] (scoped to \`/quality:status\` skill only — this issue covers the rest)
- [[415-bug-specorator-quality-metrics-fails-after-specorator-init]] (quality:metrics fails after specorator init — related symptom)
- Smoke test: D:/Projects/test (v0.7)
