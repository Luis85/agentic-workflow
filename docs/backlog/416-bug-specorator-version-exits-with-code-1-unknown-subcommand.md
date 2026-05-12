---
number: 416
kind: issue
type: bug
type_locked: false
title: "bug: specorator --version exits with code 1 (unknown subcommand)"
aliases:
  - "bug: specorator --version exits with code 1 (unknown subcommand)"
state: closed
state_reason: COMPLETED
url: https://github.com/Luis85/agentic-workflow/issues/416
author: Luis85
labels:
  - bug
  - area:scripts
  - P3
milestone: null
assignees: []
created_at: 2026-05-09T16:24:59Z
updated_at: 2026-05-09T17:11:48Z
closed_at: 2026-05-09T17:11:48Z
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
  - P3
  - kind/issue
  - type/bug
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/issues/416

## Summary

Running `specorator --version` exits with code 1 and prints `unknown subcommand '--version'`, even though the version banner is displayed correctly.

```
$ specorator --version
specorator: unknown subcommand '--version'

specorator v0.7.0 — Specorator workflow CLI
...
$ echo $?
1
```

## Impact

Any tooling, CI step, or shell script that validates the installation via `specorator --version && ...` will treat the CLI as broken. Standard convention is that `--version` exits 0.

## Root cause

`scripts/cli.ts` handles `--help` / `-h` before the subcommand lookup (line ~82), but `--version` / `-V` fall through to the unknown-subcommand branch (line ~85–91), which prints the help banner (including the version) and exits 1.

## Affected file

`scripts/cli.ts` — `main()` function, inside the `filteredArgv` guard block.

## Fix

Add `--version` / `-V` handling immediately after the `--help` guard, before the subcommand lookup:

```typescript
if (filteredArgv[0] === '--version' || filteredArgv[0] === '-V') {
  console.log(VERSION);
  process.exit(0);
}
```

## Expected

`specorator --version` prints the version string and exits 0.

## Acceptance criteria

- [ ] `specorator --version` → exits 0, stdout = semver string only (no extra text)
- [ ] `specorator -V` → exits 0, same output
- [ ] `specorator --help` unaffected
- [ ] `specorator unknown:cmd` still exits 1

## Environment

- Specorator CLI: v0.7.0
- Install method: `npm install -g specorator`
- OS: Windows 11
