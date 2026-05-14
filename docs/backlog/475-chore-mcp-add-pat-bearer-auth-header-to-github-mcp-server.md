---
number: 475
kind: pull-request
type: pull-request
type_locked: false
title: "chore(mcp): add PAT bearer auth header to GitHub MCP server"
aliases:
  - "chore(mcp): add PAT bearer auth header to GitHub MCP server"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/475
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T17:12:20Z
updated_at: 2026-05-10T17:30:40Z
closed_at: 2026-05-10T17:30:03Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: false
merged_at: null
merge_commit_sha: f09c32c6e0c1b63cca9b41bfe61699eb82609731
base_ref: develop
head_ref: chore/mcp-github-pat-auth
review_count: null
review_comments_count: null
commit_count: null
changed_files: 2
additions: 8
deletions: 2
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/475

## Summary

- Switches `.mcp.json` GitHub server from default OAuth to PAT bearer auth via `${GITHUB_PAT}` env var.
- Unblocks `/mcp` for users without a GitHub Copilot subscription and avoids the OAuth Dynamic Client Registration mismatch (Claude Code SDK requires RFC 7591 DCR; GitHub's OAuth server does not implement it).
- No new files; `.gitignore` unchanged. Token lives in the user's environment, never the repo.

## Setup for the user

1. Create a fine-grained PAT at https://github.com/settings/tokens with the repo scopes you need (`Contents`, `Issues`, `Pull requests`, `Metadata`).
2. Set the env var (PowerShell):
   ```powershell
   [Environment]::SetEnvironmentVariable("GITHUB_PAT", "ghp_yourTokenHere", "User")
   ```
3. Restart the terminal, then restart Claude Code. `/mcp` should report green for `github`.

## Test plan

- [ ] Verify `/mcp` shows `github` connected after setting `GITHUB_PAT` and restarting.
- [ ] Confirm a basic remote tool call (e.g. list repos / read file) succeeds with PAT auth.
- [ ] Confirm `${GITHUB_PAT}` is not interpolated into `.mcp.json` on commit (env-only).

## Notes

- Pre-existing test:scripts flakes (filesystem timeouts) reproduce on clean `develop` without this change. Out of scope.
- If a specific tool returns 403 / insufficient_scope, that endpoint requires a Copilot subscription; fall back to a local stdio GitHub MCP server in a follow-up PR.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
