---
number: 460
kind: pull-request
type: pull-request
type_locked: false
title: "feat(onboarding): add /specorator:onboard guided issue series"
aliases:
  - "feat(onboarding): add /specorator:onboard guided issue series"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/460
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T11:46:24Z
updated_at: 2026-05-10T14:50:08Z
closed_at: 2026-05-10T14:50:07Z
comments_count: 7
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-10T14:50:07Z
merge_commit_sha: 8dee2c6c7a0d72ad44c62405bfb8a453df27e455
base_ref: develop
head_ref: feat/issue-457-specorator-onboard
review_count: null
review_comments_count: null
commit_count: null
changed_files: 16
additions: 833
deletions: 5
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/460

## Summary

- Adds `/specorator:onboard` slash command and backing `specorator-onboard` skill
- Creates 5 linked onboarding issue templates under `templates/onboarding/`
- Idempotent: skips creation if series exists; skips if no GitHub remote or `gh` auth missing
- Registers skill in `tools/automation-registry.yml`; regenerates plugin bundle, command inventory, and workflow docs

## What it creates

When invoked, the skill creates five GitHub issues tagged `good first issue` + `status:draft` + `P2`:

1. **Create your first issue** — write a well-formed issue with acceptance criteria
2. **Triage: classify and prioritise** — labels, milestone, scope decision
3. **Break the issue down** — run `/issue:breakdown`, review draft PRs
4. **Open a PR and enter the feedback loop** — push, review, respond, re-request
5. **Accept and merge the PR** — CI green, merge, close, verify traceability

Issues are linked in sequence; the skill resolves placeholder next-step links to real issue numbers after creation.

## Test plan

- [ ] Run `/specorator:onboard` in a repo with `gh` auth → 5 issues created, linked in sequence
- [ ] Run again without `--force` → skipped with informative message
- [ ] Run in repo without GitHub remote → skipped with informative message
- [ ] Run with `--force` → existing series closed, new series created
- [ ] `npm run verify` green (pre-existing flaky tests in `project-init.test.ts` / `cli.test.ts` are unrelated)

Closes [[457-feat-onboarding-create-guided-issue-series-on-plugin-install]]
