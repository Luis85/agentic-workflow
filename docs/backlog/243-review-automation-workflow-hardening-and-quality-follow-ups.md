---
number: 243
kind: issue
type: issue
type_locked: false
title: "Review: automation, workflow hardening, and quality follow-ups"
aliases:
  - "Review: automation, workflow hardening, and quality follow-ups"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/243
author: Luis85
labels:
  - enhancement
  - codex
  - area:ci
  - area:scripts
  - P2
milestone: null
assignees: []
created_at: 2026-05-02T21:18:33Z
updated_at: 2026-05-03T22:28:08Z
closed_at: 2026-05-03T22:28:08Z
comments_count: 1
events_count: 6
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
  - codex
  - area:ci
  - area:scripts
  - P2
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/243

## Context

Requested review of automation, workflows, hardening, and quality posture for this repository on 2026-05-02.

Overall read: the baseline is strong. The repo already has a single local/CI verify gate, SHA-pinned Actions, explicit workflow permissions, Dependabot version updates, gitleaks, actionlint, zizmor SARIF, typos, release-readiness checks, automation registry validation, traceability checks, and broad script tests. The remaining work is mostly about closing repository-setting gaps, making tool acquisition more deterministic, and promoting deferred gates from documented backlog into staged follow-ups.

## Evidence collected

Local checks:

- `npm run verify` passed: 266 script tests, typecheck, automation registry, agent contract, links, generated docs, workflow docs, product page, frontmatter, Obsidian, spec-state, roadmap, traceability, and token-budget gates.
- `npm audit --audit-level=moderate` passed with 0 vulnerabilities.
- `npm outdated --long` found only patch-level dev dependency updates: `@types/node`, `typescript`, `yaml`.
- `npm run self-check -- --json` returned `status: warn`: deterministic gate passed; workflow score 90.9%; maturity L3 Traceable; 0 quality review artifacts; active blocker in `specs/zod-script-validation/workflow-state.md`; some completed workflows still lack complete downstream test evidence.

GitHub settings/API checks:

- Repository workflow token default is read-only: `default_workflow_permissions=read`, `can_approve_pull_request_reviews=false`.
- Active repository ruleset `main` targets the default branch, prevents deletion and non-fast-forward pushes, and requires pull requests. It does **not** require status checks, approving reviews, code-owner review, last-push approval, stale-review dismissal, or review-thread resolution.
- Classic branch protection API reports `Branch not protected`; the active control is the ruleset above.
- Dependabot version updates exist in `.github/dependabot.yml`, but Dependabot alerts are disabled for this repository.
- CodeQL default setup API reports `state: not-configured` for `actions`, `javascript`, `javascript-typescript`, and `typescript`.
- Secret scanning alerts: 0 open. Code scanning alerts: 0 open; previous zizmor findings are fixed.
- GitHub Pages is built at `https://luis85.github.io/agentic-workflow/`.

Reference material used:

- GitHub Actions hardening recommends least-privilege `GITHUB_TOKEN` permissions and full-length commit SHA pinning for immutable action references: https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions
- GitHub rulesets can require pull requests, status checks, review controls, and branch/tag restrictions: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository
- Dependabot alerts detect known vulnerable dependencies when advisories or dependency graph changes appear: https://docs.github.com/en/code-security/dependabot/dependabot-alerts/about-dependabot-alerts
- Dependency review can fail PRs that introduce vulnerable dependencies: https://docs.github.com/code-security/supply-chain-security/understanding-your-software-supply-chain/about-dependency-review
- CodeQL default setup is the low-maintenance path for GitHub code scanning on supported languages: https://docs.github.com/en/code-security/concepts/code-scanning/setup-types
- OpenSSF Scorecard can publish SARIF/code-scanning results and a public scorecard for open-source supply-chain posture: https://github.com/ossf/scorecard-action

## Recommendations

### P1: Make the GitHub ruleset enforce the repo contract

The repo docs say `main` is PR-only and always green, but the active ruleset currently only requires a PR and blocks deletion/non-fast-forward pushes. It does not require CI to pass before merge.

Recommended changes:

- Add required status checks for at least:
  - `Verify`
  - `pr-title`
  - `typos`
  - `gitleaks`
  - `zizmor`
  - `actionlint` when workflow files change, if GitHub ruleset path-scoped required checks fit the desired behavior.
- Require at least 1 approving review for non-trivial changes, or explicitly document why this solo repo intentionally allows 0-review merges.
- Enable review-thread resolution before merge.
- Consider requiring approval of the most recent reviewable push.
- Decide whether stale reviews should be dismissed when new commits are pushed.

Acceptance criteria:

- Repository ruleset, docs, and PR template agree on which checks/reviews are merge-blocking.
- A PR cannot merge while `npm run verify` CI is red.

### P1: Enable Dependabot alerts and add dependency-review for PRs

`.github/dependabot.yml` handles version updates, but Dependabot alerts are disabled. `npm audit` is useful locally, but it does not give a PR-diff view before new lockfile changes land.

Recommended changes:

- Enable Dependabot alerts in repository security settings.
- Consider enabling Dependabot security updates if the notification volume is acceptable.
- Add `.github/workflows/dependency-review.yml` on `pull_request` for `package.json`, `package-lock.json`, and possibly workflow dependency changes.
- Set policy explicitly: fail on high/critical vulnerabilities first; optionally add license allow/deny rules later.

Acceptance criteria:

- GitHub API no longer reports Dependabot alerts disabled.
- A PR that introduces a known vulnerable npm dependency fails dependency review.

### P1: Remove live write permissions from placeholder automation

`.github/workflows/issue-breakdown-bot.yml` is intentionally a placeholder, but the job currently grants `contents: write`, `issues: write`, and `pull-requests: write` while the active placeholder step only comments on the issue.

Risk:

- Until a model runner is wired, the workflow has broader token capability than its executable behavior needs.

Recommended changes:

- Either disable the label-triggered placeholder until the real runner exists, or split the workflow into:
  - a low-permission placeholder/comment job with only `issues: write`; and
  - a future runner job that receives `contents: write` / `pull-requests: write` only when real decomposition is enabled.
- Add a check that refuses to run branch/PR creation unless the runner secret/config is present.

Acceptance criteria:

- Labeling an issue with `breakdown-me` cannot mint a write-capable token unless the real bot path is intentionally configured.

### P2: Pin tool acquisition inside security workflows

Actions are SHA-pinned, but some runtime tools are still pulled by floating references:

- `.github/workflows/actionlint.yml` runs `bash <(curl -fsSL https://raw.githubusercontent.com/rhysd/actionlint/main/scripts/download-actionlint.bash)`.
- `.github/workflows/zizmor.yml` runs `uvx zizmor ...` without a pinned package version.
- `docs/security-ci.md` documents the same floating local commands.

Recommended changes:

- Pin the actionlint installer script to a known commit SHA, or replace it with a pinned release download plus checksum verification.
- Pin `zizmor` to a tested version in CI, then let Dependabot or a scheduled bot propose bumps.
- Document the bump procedure alongside the existing action-SHA pin policy.

Acceptance criteria:

- Security workflows are reproducible across time except for intentional dependency bump PRs.
- The docs no longer teach floating `main`/latest execution as the default secure path.

### P2: Enable CodeQL default setup for TypeScript/scripts

Code scanning exists through zizmor SARIF, but CodeQL default setup is not configured even though the repo contains TypeScript scripts and GitHub Actions workflows.

Recommended changes:

- Enable GitHub CodeQL default setup for `actions`, `javascript-typescript`, and `typescript`, or add an explicit CodeQL workflow if default setup conflicts with the repo's CI shape.
- Add CodeQL to the security docs and automation registry if it becomes an explicit workflow.

Acceptance criteria:

- GitHub code scanning includes CodeQL results for supported languages, not only zizmor workflow findings.

### P2: Replace placeholder CODEOWNERS or make it template-only

`.github/CODEOWNERS` contains placeholder owners such as `@placeholder-owner`. That is useful for a distributable template, but ineffective as live repo review ownership.

Recommended changes:

- For this upstream repo, replace placeholders with real GitHub user/team handles; or
- If the placeholders are intentional shipping template content, move the live upstream review ownership into a repo ruleset/branch policy and document that `CODEOWNERS` is adopter-facing template material.

Acceptance criteria:

- GitHub no longer treats CODEOWNERS entries as invalid/missing reviewers for the upstream repo.
- Docs explain what adopters must replace after forking.

### P2: Stage the deferred Markdown quality gate

`docs/ci-automation.md` already records why `markdownlint-cli2` was deferred: roughly 2000 findings on first trial. That is a good reason not to flip the gate on all at once, but it is now a tractable cleanup epic.

Recommended changes:

- Add a non-blocking markdownlint report workflow first, or run it only against changed files.
- Fix high-signal rules first: fenced code language tags, heading structure, duplicate H1s, and table spacing.
- Promote to a blocking gate after the baseline is clean enough.

Acceptance criteria:

- The repo has either a non-blocking markdownlint report or a documented cleanup issue with rule-by-rule rollout.

### P2: Refresh security/automation docs for current reality

`docs/security-ci.md` says CodeQL, dependency-review, OSSF Scorecard, typos, markdownlint, and conventional-commits PR titles are deferred. That is now partially stale because typos and PR-title checks are already present, while CodeQL/dependency-review/Scorecard remain candidates.

Recommended changes:

- Split the list into `implemented`, `deferred`, and `rejected for now`.
- Cross-link `docs/ci-automation.md` and `docs/security-ci.md` so adopters see one coherent automation map.
- Add a small repository-settings checklist: ruleset, required checks, Dependabot alerts, code scanning, secret scanning, Pages, and CODEOWNERS.

Acceptance criteria:

- A downstream adopter can follow the docs and reproduce the intended security posture without reverse-engineering GitHub settings.

### P3: Add Scorecard as a periodic supply-chain posture report

Given this is a public workflow/template repo, OpenSSF Scorecard is a good periodic signal after the P1/P2 hardening above.

Recommended changes:

- Add a scheduled Scorecard workflow with SARIF output.
- Publish results only if the workflow restrictions and `id-token: write` requirement are acceptable.
- Treat findings as advisory at first; promote specific checks only after triage.

Acceptance criteria:

- Scorecard results are visible in Security/code scanning or linked from docs.
- Findings are triaged into concrete repo issues instead of becoming ignored noise.

### P3: Convert self-check warning into quality backlog

`self-check` is doing useful meta-review work and currently reports:

- 0 quality review artifacts.
- No completed workflow has complete downstream test evidence yet.
- Active blocker: `zod-script-validation`.

Recommended changes:

- Create or update a quality review artifact for this automation review.
- Add backlog issues for completed workflows with 0% test evidence where that is not intentionally historical.
- Resolve or explicitly defer the `zod-script-validation` blocker.

Acceptance criteria:

- `npm run self-check -- --json` no longer reports repository-wide quality warnings, or the warnings link to accepted backlog items.

## Suggested PR slicing

1. `ci(rules): require checks and review policy for main` — GitHub settings/docs only.
2. `ci(security): enable dependency review and Dependabot alerts docs` — workflow + docs.
3. `ci(security): pin actionlint and zizmor tool acquisition` — workflow + docs.
4. `ci(codeql): enable CodeQL default setup or workflow` — settings/workflow + docs.
5. `docs(ci): refresh security automation map` — documentation cleanup.
6. `ci(bot): narrow issue-breakdown placeholder permissions` — workflow hardening.
7. `docs(quality): stage markdownlint rollout` — cleanup issue/plan before enforcement.

## Notes

- Release workflow idempotency is already being actively handled under issue [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] and PRs [[240-docs-release-add-immutable-releases-pre-condition-recovery]]-[[242-feat-release-add-layer-1-immutable-releases-probe-233]], so I did not duplicate that as a primary recommendation here.
- This issue intentionally avoids changing the repo. It is a review report and backlog seed.
