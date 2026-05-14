---
number: 415
kind: issue
type: bug
type_locked: false
title: "bug: specorator quality:metrics fails after specorator init — no .git or package.json warning"
aliases:
  - "bug: specorator quality:metrics fails after specorator init — no .git or package.json warning"
state: closed
state_reason: completed
url: https://github.com/Luis85/agentic-workflow/issues/415
author: Luis85
labels:
  - bug
  - area:scripts
  - P2
  - track:specorator-improvement
  - roadmap:cli-init
milestone: null
assignees: []
created_at: 2026-05-09T16:24:52Z
updated_at: 2026-05-09T17:32:05Z
closed_at: 2026-05-09T17:32:05Z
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
  - roadmap:cli-init
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/415

## Summary

After `specorator init` completes successfully, running `specorator quality:metrics` (or any other CLI subcommand that needs a project root) immediately fails with:

```
specorator: could not locate a project root (no package.json or .git found above <dir>). Run from your project root or use --cwd.
```

The `init` command creates the full Specorator project shell (121 files/folders) but does not create a `.git` repo or `package.json`, and gives no warning that either is required for the CLI to function.

## Reproduction

1. Empty folder
2. `specorator init` → succeeds, 121 paths created
3. `specorator quality:metrics` → fails immediately

## Root cause

`scripts/lib/find-repo-root.ts` — `findRepoRoot()` walks up the tree looking for `.git` or `package.json`. Neither exists in a bare `specorator init` output. The error is only surfaced when a subsequent command is run, not at init time.

`scripts/init-project.ts` (lines 76–80) prints the success summary but makes no mention of the `.git` requirement.

## Affected file

`scripts/init-project.ts` — success output block (lines 76–80 in the `main()` try block).

## Fix

After the success summary, check whether `.git` exists in `targetRoot`. If not, print a `warn` line:

```typescript
const hasGit = fs.existsSync(path.join(report.targetRoot, '.git'));
if (!hasGit && !args.dryRun) {
  console.warn('\nNext step: run `git init` before using other specorator commands.');
}
```

Optionally, also wire this check into `specorator doctor` so it can be detected post-init.

## Expected

One of:
- `specorator init` warns at the end: "Run `git init` before using other CLI commands"
- `specorator doctor` catches and reports the missing project root anchor
- `specorator init` optionally creates `.git` when `--git` flag is passed (stretch goal)

## Workaround

Run `git init` manually before using any other `specorator` subcommands.

## Acceptance criteria

- [ ] `specorator init` in an empty folder prints a `Next step: run \`git init\`` warning when no `.git` is found
- [ ] Warning is suppressed in `--dry-run` mode
- [ ] Warning does not appear when `.git` already exists in the target folder
- [ ] `specorator doctor` (stretch) also flags missing `.git` / `package.json`

## Environment

- Specorator CLI: v0.7.0
- Install method: `npm install -g specorator` (via Claude Code plugin marketplace)
- OS: Windows 11
