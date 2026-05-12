---
number: 471
kind: pull-request
type: pull-request
type_locked: false
title: "feat: add GitHub remote MCP server to project config"
aliases:
  - "feat: add GitHub remote MCP server to project config"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/471
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-10T15:50:37Z
updated_at: 2026-05-10T16:10:07Z
closed_at: 2026-05-10T16:10:04Z
comments_count: 0
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: false
merged: true
merged_at: 2026-05-10T16:10:04Z
merge_commit_sha: a7dfe93b2ff5e1574c6a60ee89a83f2fa0770d39
base_ref: develop
head_ref: feat/github-mcp-server
review_count: null
review_comments_count: null
commit_count: null
changed_files: 8
additions: 170
deletions: 0
tags:
  - kind/pull-request
  - type/pull-request
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/pull/471

## Summary

- Adds `.mcp.json` at repo root registering the **GitHub remote MCP** (`https://api.githubcopilot.com/mcp/`) so Specorator agents can drive issues, pull requests, branches, and review comments through MCP tools instead of ad-hoc `gh`-CLI shellouts.
- Transport: HTTP. Auth: per-user OAuth via the client's MCP UI (`/mcp` in Claude Code). No secrets in repo.
- Scope: all toolsets (issues, pull_requests, repos, actions, code_security, …). Tightening is a follow-up if the surface proves too wide.

## What's in the diff

- `.mcp.json` — single-server registry, JSON-schema-tagged.
- `docs/mcp-servers.md` — canonical doc: configured servers, first-time OAuth, per-user opt-out, security notes, how to add future servers.
- `docs/specorator-product/tech.md` — new bullet under *Runtime And Plugin Boundaries* distinguishing **consumed** MCP servers from the future Specorator-as-broker work.
- `docs/sink.md` — adds `.mcp.json` row.

## Distinct from [[316-feat-add-specorator-mcp-server-v1-capability-broker-for]]

[#316]([[316-feat-add-specorator-mcp-server-v1-capability-broker-for]]) is about Specorator **exposing** an MCP server (capability broker). This PR is about **consuming** GitHub's MCP. The two coexist.

## Test plan

- [x] `npm run verify` green locally in worktree (`.worktrees/github-mcp-server`).
- [ ] Reviewer: open this branch in Claude Code, run `/mcp`, confirm the `github` server appears and OAuth completes.
- [ ] Reviewer: invoke a read-only MCP tool (e.g. list issues) to confirm wiring; flag if the tool surface looks too broad.
- [ ] CI: PR title check, verify, security scans.

## Security considerations

- OAuth tokens stay in the client's secure storage; never written to the repo.
- All toolsets enabled = full GitHub API surface scoped to the authenticated user. Audit logs attribute agent actions to that user.
- Destructive actions (close PRs, delete branches, merge) still require explicit human authorization per Constitution Article IX.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
