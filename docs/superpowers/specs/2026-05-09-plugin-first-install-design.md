---
title: "Plugin-first install — design"
folder: "docs/superpowers/specs"
description: "Restructure README and install docs so the Claude Code plugin is the canonical Specorator install path, paired with `npm install -g specorator` for the CLI; demote `git clone` to a secondary path for non-Claude tools and template contributors."
status: design
owner: docs
created: 2026-05-09
updated: 2026-05-09
---

# Plugin-first install — design

## Context

Specorator v0.6.1 shipped as an installable Claude Code plugin (`claude-plugin/specorator/`) with `marketplace.json` at the repo root, an auto-derived plugin manifest version, and `npm run verify` / release-readiness gates wired in. v0.6.2 patched the dispatch-readiness `main` lookup. v0.7.0 (per ADR-0040 / [`2026-05-09-npm-publish-migration-design.md`](./2026-05-09-npm-publish-migration-design.md)) migrated the npm CLI from GitHub Packages (`@luis85/agentic-workflow`, auth-walled) to npmjs.com as `specorator` (unscoped, public, no auth). The plugin + CLI distribution surface is now stable on `main`.

Today the README and most onboarding docs still lead with the template-clone install:

```bash
git clone https://github.com/Luis85/agentic-workflow.git my-project
cd my-project
npm install
npm run verify
claude
```

The plugin install path is documented (`docs/how-to/install-claude-plugin.md`) but buried in the "Tool Guides" list, and even that doc requires a local clone before `/plugin marketplace add ./path/to/agentic-workflow`. Adopters who want the reusable Claude layer without forking the template hit unnecessary friction.

GitHub-direct marketplace install (`/plugin marketplace add Luis85/agentic-workflow`) is structurally available — `.claude-plugin/marketplace.json` and `claude-plugin/specorator/` are both checked into `main`. The `specorator` CLI is on npmjs.com via `npm install -g specorator` — public, no `.npmrc` configuration, no PAT. Together these unblock a one-paste install for Claude Code adopters. We have not documented either path.

## Goal

Make `/plugin marketplace add Luis85/agentic-workflow` the canonical primary install for Specorator on Claude Code. Demote `git clone` to a secondary path documented for:

- Non-Claude tool adopters (Codex, Cursor, Aider, Copilot, Gemini) — they cannot load Claude Code plugins, so they still need the cloned template.
- Template contributors hacking on Specorator itself.

## Non-goals

- No change to plugin packaging, marketplace manifest format, or release flow.
- No change to non-Claude tool support model — cross-tool guides keep their clone-based install.
- No ADR — install method change is reversible and documentation-only.
- No deprecation of the Specorator template repository as a cloneable artifact. Cloning remains a supported path; it is no longer the primary path.

## Architecture

Two-PR rollout, sequenced.

### PR 1 — Canonical install path

Surgical edits to the docs that adopters land on first.

**`README.md`**

- Replace the "Get Started In 5 Minutes" code block with the two-step install flow (npm CLI + Claude Code plugin):

  ```bash
  npm install -g specorator
  ```

  ```text
  /plugin marketplace add Luis85/agentic-workflow
  /plugin install specorator@specorator-marketplace
  /reload-plugins
  /specorator:welcome
  /specorator:init
  ```

  The npm CLI exposes `specorator init` (project file seeding); the plugin exposes the Claude agents, skills, and slash commands. Both are needed for the conversational golden path. Neither requires `.npmrc` configuration or a PAT — the CLI is on npmjs.com (public, no auth) and the plugin marketplace pulls from `Luis85/agentic-workflow` on GitHub directly.

- Add a short "Other tools or working on the template?" subsection that points to the clone path and the cross-tool guides.
- Update the status note to mention plugin-first install as of v0.7.0.

**`docs/how-to/install-claude-plugin.md`**

- Add a "Prerequisite — install the npm CLI" section at the top: `npm install -g specorator` (one line, no `.npmrc`, no PAT). The CLI provides the `specorator init` command that `/specorator:init` shells out to.
- Restructure into two plugin install paths under one page:
  1. **Install from GitHub (recommended)** — `/plugin marketplace add Luis85/agentic-workflow`. Pulls `marketplace.json` + `claude-plugin/specorator/` from `main` directly; no local clone required.
  2. **Install from a local clone (contributors / template-improvement)** — keep the existing `npm run build:claude-plugin` + `/plugin marketplace add ./path/to/agentic-workflow` flow as a sub-section. Useful when iterating on the plugin source itself.
- Keep the `/specorator:welcome` and `/specorator:init` follow-up sections shared between both paths.

**`claude-plugin/specorator/README.md`**

- Reorder the `Local install test` section so the GitHub-direct command is shown first; keep `claude --plugin-dir ./claude-plugin/specorator` as the contributor / smoke-test variant.

### PR 2 — Secondary doc sweep

Filed only after PR 1 merges and the GitHub-direct install path is confirmed working end-to-end.

- `docs/onboarding/personas.md` — each persona's first step references the plugin install.
- `docs/onboarding/README.md` and `docs/onboarding/first-time-adopter-walkthrough-2026-05.md` — first-step framing.
- `docs/tutorials/first-feature.md` — prereq line.
- `docs/cross-tool/README.md` — framing: "Claude Code: install plugin. Other tools: clone."
- `docs/cross-tool/{codex,cursor,aider,copilot,gemini}.md` — keep clone instructions; cross-link the plugin install for adopters who use Claude Code alongside the listed tool.
- `docs/product-brief.md`, `REQUIREMENTS.md` — install references where they read as canonical.

### Out of scope (followups, not in either PR)

- `.claude/worktrees/` mirrored copies — auto-sync from primary tree.
- `graph/` generated reports — regenerated, not authored.
- `claude-plugin/specorator/skills/specorator-design/` HTML/JSX UI examples — UI mockups, not install docs.

## Pre-flight risk gate

Before PR 1 ships:

1. **CLI install** — from a clean shell with no global `specorator` binary:

   ```bash
   npm install -g specorator
   specorator --version
   ```

   Expected: `0.7.0` (or whatever version is current). Fails closed if the v0.7.0 npm publish migration has not landed yet — block PR 1 until it has.

2. **Plugin install** — from a clean Claude Code session (no Specorator marketplace registered), run:

   ```text
   /plugin marketplace add Luis85/agentic-workflow
   /plugin install specorator@specorator-marketplace
   /reload-plugins
   /specorator:welcome
   /specorator:init --dry-run
   ```

3. Confirm: plugin loads, agents/skills/commands visible, `/specorator:welcome` runs, `/specorator:init --dry-run` completes (CLI from step 1 is on PATH).

4. **Smoke test verdict:**
   - All steps green → ship PR 1.
   - GitHub-direct plugin install fails → drop back to local-clone-primary in PR 1.
   - Plugin install works but `/specorator:init` reports `command not found` → CLI install failed; do not paper over with `npm pack`-from-clone instructions, fix the npmjs.com publication.

   Smoke test on plugin-only path (no `/specorator:init`) was already confirmed working on 2026-05-09 against `Luis85/agentic-workflow`. The CLI half waits on the npm publish migration (see [`2026-05-09-npm-publish-migration-design.md`](./2026-05-09-npm-publish-migration-design.md)).

## Verification

- `npm run verify` green for PR 1 and PR 2 (markdownlint, spell check, link check).
- Manual smoke from the pre-flight risk gate above before PR 1 review-ready.
- After PR 1 merges to `main` (next release window), repeat the pre-flight smoke test from a fresh Claude Code session against `main` to confirm adopters see the new path.

## Rollout

- **Blocker:** ADR-0040 npm publish migration (v0.7.0) must merge first. The README's `npm install -g specorator` line cannot make a true claim until `specorator` exists on npmjs.com.
- **PR 1** — topic branch `docs/plugin-first-install` → `develop`. Pre-staged on the branch; pushed and PR'd after v0.7.0 publishes successfully and the smoke test (above) is green. Folds into v0.7.1 patch or v0.8 minor. No special docs-only release tag.
- **PR 2** — opened only after PR 1 merges and the install path is verified.

## Why no ADR

Install method change is documentation-only and reversible:

- `marketplace.json` and `claude-plugin/specorator/` shape unchanged.
- Plugin manifest version still derived from `package.json#version`.
- Local-clone install path remains documented and supported.
- Cross-tool support model unchanged.

If the plugin distribution model itself changes (e.g. moving the plugin to a separate repo, publishing a Claude Code plugin marketplace, or dropping local-clone install entirely), that warrants an ADR.

## References

- Plugin install how-to: [`docs/how-to/install-claude-plugin.md`](../../how-to/install-claude-plugin.md).
- Plugin package contract: [`claude-plugin/specorator/README.md`](../../../claude-plugin/specorator/README.md).
- Marketplace manifest: [`.claude-plugin/marketplace.json`](../../../.claude-plugin/marketplace.json).
- v0.6.1 plugin wire-up commit: PR #393.
- v0.6.2 release log entry: [`specs/version-0-6-plan/implementation-log.md`](../../../specs/version-0-6-plan/implementation-log.md).
