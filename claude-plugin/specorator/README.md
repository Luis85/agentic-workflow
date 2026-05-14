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

The build step also rewrites `.claude-plugin/plugin.json`. The `version` field is derived from the repository's `package.json#version`; do not edit `plugin.json` by hand.

Run:

```bash
npm run check:claude-plugin
```

to verify that the package manifest, marketplace entry, and generated Claude assets are present and in sync. This check is part of `npm run verify`, so drift fails the local gate before push.

## Install paths

The canonical install is two one-line commands — npm CLI plus Claude Code plugin:

```bash
npm install -g specorator
```

```text
/plugin marketplace add Luis85/agentic-workflow
/plugin install specorator@specorator-marketplace
/reload-plugins
/specorator:welcome
```

The CLI is on npmjs.com (public, no auth, no `.npmrc` config) per [ADR-0040](../../docs/adr/0040-migrate-npm-publication-to-npmjs-com.md). The plugin marketplace pulls from the GitHub repository directly; no clone required.

Contributors iterating on the plugin source can install from a local checkout instead. Add the repository as a local marketplace:

```text
/plugin marketplace add ./path/to/agentic-workflow
/plugin install specorator@specorator-marketplace
/reload-plugins
/specorator:welcome
```

Or smoke-test the plugin directly without marketplace install:

```bash
claude --plugin-dir ./claude-plugin/specorator
```

> **Important — executable permissions for `--plugin-dir` and marketplace installs:**
> The `bin/` scripts are stored in git with mode `100644`. The `postinstall` npm
> lifecycle step (which runs `chmod +x`) is **not** executed for `--plugin-dir`
> or marketplace installs. If `specorator-*` commands fail with
> `Permission denied` (exit 126), make them executable once:
>
> ```bash
> chmod +x claude-plugin/specorator/bin/*
> ```

Installing the plugin makes the reusable Claude layer available. Claude Code does not currently expose a documented plugin post-install hook for running project setup automatically, so `/specorator:welcome` is the first-run guide. It dry-runs initialization, summarizes the report, and recommends the next workflow entry point.

To create durable project files in the folder opened in Claude Code, run:

```text
/specorator:init --dry-run
/specorator:init
```

The initializer is non-destructive by default. Existing files are skipped and listed in `.specorator/install-report-*.md` so established projects can merge Specorator guidance intentionally.

## Scripts

When Specorator is installed as a Claude Code plugin and the `bin/` directory is on `PATH`, the following commands are available:

| Command | Equivalent |
|---|---|
| `specorator-verify` | `npm run verify` |
| `specorator-doctor` | `npm run doctor` |
| `specorator-self-check` | `npm run self-check` |
| `specorator-quality-metrics` | `npm run quality:metrics` |

> **Note:** When installing via `claude --plugin-dir` or marketplace (not via `npm install`), run `chmod +x bin/*` once from the plugin directory to make the wrapper scripts executable. GitHub's push API does not support setting file mode, so bin scripts are stored as mode `100644` in the repository; the `postinstall` npm lifecycle step is the only automated path for `npm install` users.
