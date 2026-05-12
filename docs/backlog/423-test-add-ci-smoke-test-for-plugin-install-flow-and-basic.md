---
number: 423
kind: issue
type: issue
type_locked: false
title: "test: add CI smoke test for plugin install flow and basic CLI command execution"
aliases:
  - "test: add CI smoke test for plugin install flow and basic CLI command execution"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/423
author: Luis85
labels:
  - area:ci
  - area:scripts
  - P2
  - track:specorator-improvement
milestone: null
assignees: []
created_at: 2026-05-09T16:54:18Z
updated_at: 2026-05-09T18:11:08Z
closed_at: 2026-05-09T18:11:08Z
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
  - area:ci
  - area:scripts
  - P2
  - track:specorator-improvement
  - kind/issue
  - type/issue
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/423

## Problem

Bugs [[414-bug-quality-status-skill-invokes-npm-run-quality-metrics]], [[415-bug-specorator-quality-metrics-fails-after-specorator-init]], [[416-bug-specorator-version-exits-with-code-1-unknown-subcommand]], and [[417-bug-plugin-install-produces-double-namespaced-commands]] were all caught by **manual** smoke testing of the v0.7 plugin install flow (D:/Projects/test). None were caught by CI. The automated test suite runs against the template repo but does not exercise the plugin consumer path:

1. \`npm install -g @luis85/agentic-workflow\` (or local pack)
2. \`specorator init\` in a fresh directory (no \`.git\`, no \`package.json\`)
3. Install the Claude Code plugin
4. Run \`specorator --version\`, \`specorator quality:metrics\`, verify exit codes

Without this, every plugin release requires a manual smoke run to catch regressions.

## What to do

Add a CI job (e.g. \`.github/workflows/smoke-test.yml\`) that:

- Packs the package (\`npm pack\`)
- Installs it into a temp directory
- Runs \`specorator --version\` → assert exit 0, version string on stdout
- Runs \`specorator init\` → assert exit 0, expected files created
- Runs \`specorator quality:metrics\` → assert it exits with a recognized code (not command-not-found)
- Runs \`specorator help\` (or \`specorator\` no-args) → assert exit 0

Gate: smoke test job must pass before the release workflow proceeds.

## Acceptance

- [ ] \`smoke-test.yml\` CI job added
- [ ] Covers: \`--version\`, \`init\`, \`quality:metrics\`, no-args banner
- [ ] Runs on every PR that touches \`scripts/\`, \`package.json\`, or \`plugins/\`
- [ ] Verify gate references the smoke test job

## References

- [[414-bug-quality-status-skill-invokes-npm-run-quality-metrics]], [[415-bug-specorator-quality-metrics-fails-after-specorator-init]], [[416-bug-specorator-version-exits-with-code-1-unknown-subcommand]], [[417-bug-plugin-install-produces-double-namespaced-commands]] — all found only via manual smoke test
- [[422-bug-npm-run-quality-metrics-in-agents-skills-breaks-in]] — systemic npm-run invocation bug (same root cause: no automated consumer-path test)
