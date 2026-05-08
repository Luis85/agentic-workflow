---
title: "Specorator Claude Code Plugin"
folder: "claude-plugin/specorator"
description: "Installable Claude Code plugin package generated from Specorator's canonical agents, skills, and slash commands."
entry_point: true
---

# Specorator Claude Code Plugin

This directory is the installable Claude Code plugin package for Specorator.

The canonical source remains the repository's `.claude/` directory. Run:

```bash
npm run build:claude-plugin
```

to refresh this package from:

- `.claude/agents/`
- `.claude/skills/`
- `.claude/commands/`

Run:

```bash
npm run check:claude-plugin
```

to verify that the package manifest, marketplace entry, and generated Claude assets are present and in sync.

## Local install test

From the repository root:

```bash
claude --plugin-dir ./claude-plugin/specorator
```

Or add the repository marketplace in Claude Code and install `specorator` from it:

```text
/plugin marketplace add ./path/to/agentic-workflow
/plugin install specorator@specorator-marketplace
/reload-plugins
```

Installing the plugin makes the reusable Claude layer available. It does not scaffold a project by itself; a future `specorator init` / `/specorator:init` slice will copy or merge durable workflow files such as `AGENTS.md`, `memory/`, `templates/`, and starter folders into a downstream project.
