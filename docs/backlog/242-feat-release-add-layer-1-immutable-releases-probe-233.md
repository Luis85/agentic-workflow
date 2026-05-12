---
number: 242
kind: pull-request
type: pull-request
type_locked: false
title: "feat(release): add Layer-1 immutable-Releases probe (#233)"
aliases:
  - "feat(release): add Layer-1 immutable-Releases probe (#233)"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/242
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T20:33:28Z
updated_at: 2026-05-02T21:26:46Z
closed_at: 2026-05-02T21:26:44Z
comments_count: 4
events_count: 16
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T21:26:44Z
merge_commit_sha: 9fa09c73dfa288e8c2cffacea0f0ef9af0d19872
base_ref: main
head_ref: feat/release-readiness-immutable-probe
review_count: 5
review_comments_count: 5
commit_count: 5
changed_files: 11
additions: 395
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/242

## Summary

Prevention **E** from [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] punch list — closes the punch list (A, B, C, D, F all merged today).

Emits a non-blocking warning when the most recent Release on the repository was auto-flagged immutable. That's the heuristic that Repo Setting "Immutable releases" is on. The setting itself is UI-only beta and the \`/repos/{owner}/{repo}\` API does not expose it, so a probe against the latest Release is the best signal available before a dispatch.

## Why warning, not error

- **Setting can be org-controlled.** The v0.5.0 incident showed the setting is not always operator-controlled — org-level defaults can propagate and the operator may not have permission to flip it on the repo. Failing closed here could block legitimate dispatches.
- **Heuristic, not authoritative.** Operator could have toggled the setting between the most recent Release and the current dispatch.
- **Existing JSON contract.** Anything in \`report.diagnostics\` is a hard failure that the workflow's readiness step fails on. Warnings live alongside via the new \`ReadinessWarning\` type so consumers of the existing contract are not silently upgraded into a hard failure.

The warning surfaces as a \`::warning::\` GitHub Actions annotation inline with the readiness step output. Operators see it; the dispatch continues.

## Changes

### Library

- \`scripts/lib/release-readiness.ts\`
  - \`RELEASE_READINESS_WARNING_CODES.ImmutableRepo\` constant.
  - \`GitHubInterface { latestReleaseImmutable(): boolean | null }\` (null = no releases yet OR API error — fail-quiet).
  - \`ReadinessWarning\` type (separate from \`Diagnostic\`).
  - \`checkRepoImmutableSetting(github): ReadinessWarning[]\` — returns one warning when latest Release immutable, none otherwise.

### CLI

- \`scripts/check-release-readiness.ts\`
  - \`realGitHub()\` wires \`gh api repos/{owner}/{repo}/releases?per_page=1 --jq '.[0].immutable'\`.
  - Emits \`::warning::CODE: message\` to stderr when probe returns true.
  - Skipped under \`--json\` so the JSON output contract stays clean.

### Tests

- 3 new test cases in \`tests/scripts/release-readiness.test.ts\` — immutable=true emits warning, immutable=false silent, null silent (fail-quiet).

### Docs

- \`docs/release-operator-guide.md\` §10 gains a "Layer 1 warnings" sub-table documenting the code and severity.
- Regenerated typedoc for the new exports.

## Test plan

- [x] \`npm run test:scripts\` — 3 new tests pass.
- [x] \`npm run verify\` green locally (26.2s).
- [ ] Next dispatch will exercise the probe against the live repo. Expected behaviour: immutable setting is currently OFF (cleared during the v0.5.1 recovery), so no warning fires. If someone flips it back on, the next dispatch warns inline.

## What this does NOT do

- Does not block dispatch. Intentional — see "Why warning, not error".
- Does not detect the setting itself if no Release exists yet. Cannot — \`/repos/{owner}/{repo}\` does not expose it. Closes when GitHub adds the setting to the API surface; until then this is the best signal.

Refs [[233-fix-v05-1-ship-proper-github-release-for-v0-5-immutable]] prevention E (closes the prevention punch list) · ADR-0020 · SPEC-V05-005.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
