---
number: 56
kind: pull-request
type: pull-request
type_locked: false
title: "chore(ci): add actionlint, zizmor, gitleaks security gates"
aliases:
  - "chore(ci): add actionlint, zizmor, gitleaks security gates"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/56
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T21:25:00Z
updated_at: 2026-04-28T21:36:57Z
closed_at: 2026-04-28T21:36:55Z
comments_count: 1
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T21:36:55Z
merge_commit_sha: 03e09470e5cc7601914b8e296ac212325d212052
base_ref: main
head_ref: chore/ci-hardening
review_count: 2
review_comments_count: 15
commit_count: 3
changed_files: 8
additions: 211
deletions: 7
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/56

## What does this PR do?

Adds three standalone GitHub Actions workflows that harden the repo outside the existing `verify` gate:

| Workflow | Catches | Trigger |
| --- | --- | --- |
| **actionlint** | Workflow YAML schema errors, deprecated action calls, shellcheck inside `run:` blocks | PR + push to `main` (paths-filtered to `.github/`) |
| **zizmor** | Workflow security smells: template injection, unpinned actions, excessive permissions, dangerous triggers — SARIF + build gate | PR + push to `main` (paths-filtered) + weekly schedule |
| **gitleaks** | Committed secrets across the full git history | PR + push to `main` + weekly schedule |

The `verify` gate stays fast and deterministic; security audits live in their own workflow files per the existing rule in `docs/verify-gate.md` ("not a security audit"). Each gate is independently enableable / replaceable.

## Type of change

- [x] Workflow / process change (requires ADR if irreversible)

> Reversible: each workflow is a standalone YAML file. No ADR filed.

## Checklist

- [x] `npm run verify` gate is green locally
- [x] Docs and steering files updated in this PR — no "I'll do it after"
  - New: `docs/security-ci.md`
  - Updated: `docs/sink.md` (workflow registry rows), `docs/verify-gate.md` (cross-link)
- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected
- [x] ADR filed if this is an irreversible architectural decision — N/A (reversible)
- [x] `workflow-state.md` updated if a stage changed — N/A
- [x] Examples in `examples/` updated or noted as unaffected — unaffected

## Notes for reviewer

- **zizmor persona split:** SARIF run uses `--persona=auditor` (max signal to Security tab), the gate run uses default persona so the PR does not block on stylistic findings (e.g. unpinned major-version tags). Tighten later — see `docs/security-ci.md`.
- **gitleaks license:** repo is public/personal, gitleaks-action is free in this configuration. If the template is adopted into a GitHub org, a `GITLEAKS_LICENSE` secret may be required.
- **Action pinning:** workflows still reference major-version tags (`actions/checkout@v6`) consistent with the existing `verify.yml` and `pages.yml`. Pinning to SHA + Dependabot is a deliberate follow-up.

## Test plan

- [ ] CI: `actionlint`, `zizmor`, `gitleaks`, `Verify` all green on this PR
- [ ] After merge: zizmor SARIF visible under repo **Security → Code scanning**

🤖 Generated with [Claude Code](https://claude.com/claude-code)
