---
number: 457
kind: issue
type: issue
type_locked: false
title: "feat(onboarding): create guided issue series on plugin install"
aliases:
  - "feat(onboarding): create guided issue series on plugin install"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/457
author: Luis85
labels:
  - enhancement
  - P1
  - track:specorator-improvement
  - status:draft
milestone: null
assignees: []
created_at: 2026-05-10T10:59:44Z
updated_at: 2026-05-10T14:50:08Z
closed_at: 2026-05-10T14:50:08Z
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
  - enhancement
  - P1
  - track:specorator-improvement
  - status:draft
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/457

## Problem

Users who install the Specorator plugin land cold. There is no guided path explaining how to use the workflow in practice. The result is high drop-off before the first real feature is started.

## Proposed solution

On first plugin install, automatically create a set of pre-seeded GitHub issues that walk the user through the core workflow using **real GitHub issues as the onboarding vehicle** — not docs, not a README, but live practice.

## Onboarding issue series (in order)

Each issue below is created automatically at install time. Issues are linked in sequence; completing one surfaces the next.

| # | Title | What it teaches |
|---|---|---|
| 1 | **Create your first issue** | Write a well-formed issue (title, description, labels, priority, acceptance criteria) |
| 2 | **Triage: classify and prioritise** | Apply the label taxonomy, set priority (P1–P3), assign to a milestone, decide in/out-of-scope |
| 3 | **Break the issue down** | Run `/issue:breakdown` to decompose into vertical slices; review the generated draft PRs |
| 4 | **Open a PR and enter the feedback loop** | Push a branch, open a draft PR, request a Codex review, respond to feedback, re-request review |
| 5 | **Accept and merge the PR** | Confirm CI green, approve, merge via the correct strategy, close the parent issue, verify traceability |

## Acceptance criteria

- [ ] On first install (plugin `onInstall` hook or equivalent entry point), the series is created in the active GitHub repo via `gh issue create`.
- [ ] Each issue body contains: the goal, step-by-step instructions referencing the relevant skill/command, and a "next step" link to the following issue.
- [ ] Issues are tagged `good first issue` + `status:draft`; priority defaults to `P2`.
- [ ] A guard prevents re-creation if the series already exists (idempotent install).
- [ ] The series can be triggered manually via a `/specorator:onboard` command for existing users.
- [ ] Creation is skipped (with a user-visible message) if the repo does not have a GitHub remote or `gh` auth is missing.

## Out of scope

- Content changes to the existing skills or docs.
- Onboarding for non-GitHub repos.
- Any UI beyond the issue bodies themselves.

## Notes

- Onboarding issue bodies should reuse language and examples from `docs/` where possible — single source of truth.
- Consider whether the series lives as a template in `templates/onboarding/` so it can be versioned and updated independently of the install logic.
- This is a `track:specorator-improvement` change — use `/specorator:update` as the workflow entry point.

/cc target: v0.8.0
