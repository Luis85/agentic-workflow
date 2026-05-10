---
title: MCP Servers
folder: docs
description: Project-scoped Model Context Protocol servers shared via `.mcp.json` and how to authenticate to them.
entry_point: false
---

# MCP Servers

Project-scoped Model Context Protocol (MCP) servers live in [`.mcp.json`](../.mcp.json) at the repo root. Claude Code, Codex, and any MCP-aware client read this file on launch and offer the configured servers to the agent. Per-user secrets stay outside the file — the project config carries only the connection shape.

> Distinct from [#316](https://github.com/Luis85/agentic-workflow/issues/316) (Specorator-as-MCP-server). This page tracks MCP servers Specorator agents *consume*, not the broker Specorator may *expose*.

## Configured servers

### `github` — GitHub remote MCP

| Field | Value |
|---|---|
| Transport | HTTP |
| URL | `https://api.githubcopilot.com/mcp/` |
| Auth | OAuth (per user, browser flow) |
| Toolsets | All (issues, pull_requests, repos, actions, code_security, …) |

Used by agents that need to read or modify GitHub state — open / close / comment on issues and PRs, manage branches and refs, post and resolve review comments, inspect workflow runs.

## Plugin distribution

The Specorator Claude Code plugin (under `claude-plugin/specorator/`) ships the same registry: `claude-plugin/specorator/.mcp.json` is a generated copy of the root `.mcp.json`, materialised by `npm run build:claude-plugin` and verified by `check:claude-plugin`. Adopters who install the plugin from the marketplace inherit the GitHub MCP server automatically — no per-repo `.mcp.json` required on their side. Source of truth stays at the repo root; the plugin copy must never be edited by hand.

## First-time setup

1. Open this repo in Claude Code (or another MCP-aware client).
2. Run the client's MCP UI — in Claude Code, type `/mcp`.
3. Select **github** and follow the OAuth device flow in the browser.
4. The token is stored by the client per user; nothing is written to the repo.

The `.mcp.json` file is checked in so every collaborator gets the same server list. Each collaborator authenticates independently.

## Disabling for one user

If a collaborator does not want the GitHub MCP enabled locally, they can:

- In Claude Code: `/mcp` → disable the `github` server, or set `"enabledMcpjsonServers": []` in their personal `.claude/settings.local.json`.
- In Codex / other clients: follow the client's per-server disable mechanism.

Do not delete `.mcp.json` or remove the entry to opt out — that breaks the contract for everyone else.

## Security notes

- **No secrets in repo.** OAuth tokens stay in the client's secure storage. PATs, when used by individual contributors instead of OAuth, must come from environment variables — never the file.
- **Network egress.** The `github` server reaches `api.githubcopilot.com` from the developer machine. Confirm this aligns with corporate egress policy before enabling.
- **Tool surface.** With all toolsets enabled, the MCP exposes the full GitHub API surface scoped to the authenticated user. Treat agent actions on GitHub as if the user ran them — they appear in audit logs under that account.
- **Destructive actions.** Closing PRs, deleting branches, or merging require explicit human authorization per [Article IX of the constitution](../memory/constitution.md). Agents must ask before acting on shared state.

## Adding a new server

1. Append the server entry to `.mcp.json`, matching the existing JSON shape.
2. Document the server in this file — transport, auth, toolset, intended consumer agents.
3. If the server requires secrets, document the required env var and add it to your local `.env` template (never commit the value).
4. Open a PR; reviewers should call out new outbound network targets and any expansion of agent authority.
