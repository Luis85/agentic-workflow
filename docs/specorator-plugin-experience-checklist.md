---
title: "Specorator plugin experience checklist"
folder: "docs"
description: "Obsidian-friendly working checklist for getting the best experience from the Specorator Claude Code plugin in a downstream project."
entry_point: false
status: active
checklist_type: plugin-adoption
plugin: specorator
owner: user
last_reviewed: 2026-05-08
---
# Specorator Plugin Experience Checklist

Use this as a working report after installing the Specorator Claude Code plugin in a project. It is safe to edit in Obsidian; the frontmatter uses flat properties so Obsidian Properties can display it.

## Install

- [ ] Install or update the Specorator package from the chosen release channel.
- [ ] Add the Specorator Claude plugin marketplace.
- [ ] Install `specorator@specorator-marketplace`.
- [ ] Reload Claude Code plugins.
- [ ] Confirm `/specorator:init` appears in Claude Code.
- [ ] Run `/specorator:welcome` from the project folder.

## Project Shell

- [ ] Review the `/specorator:welcome` dry-run summary.
- [ ] Run `/specorator:init --dry-run` manually if you need another preview.
- [ ] Review the generated `.specorator/install-report-*.md`.
- [ ] Confirm skipped paths are expected for this project.
- [ ] Run `/specorator:init` only after the dry-run looks correct.
- [ ] Review newly created `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`, and `docs/steering/`.

## Existing Project Integration

- [ ] Merge Specorator guidance manually into any pre-existing `AGENTS.md` or `CLAUDE.md`.
- [ ] Keep existing project conventions that are still valid.
- [ ] Fill `docs/steering/product.md` with the product context.
- [ ] Fill `docs/steering/tech.md` with the actual stack, build, test, and deployment commands.
- [ ] Fill `docs/steering/quality.md` with project-specific verification expectations.
- [ ] Decide whether the project needs `/stock-taking:start`, `/scaffold:start`, or direct `/spec:start`.

## Daily Use

- [ ] Start feature work with `/spec:start <feature-slug>` or the conversational orchestrator.
- [ ] Keep feature state in `specs/<feature-slug>/workflow-state.md`.
- [ ] Run the project verification command before commits and PRs.
- [ ] Record irreversible decisions with ADRs.
- [ ] Add glossary terms when domain language stabilizes.

## Obsidian

- [ ] Open the project root as an Obsidian vault.
- [ ] Confirm this checklist appears under `docs/`.
- [ ] Use Obsidian Properties only for flat frontmatter values.
- [ ] Edit nested or workflow-critical frontmatter in source mode.
- [ ] Keep `.obsidian/` and `.trash/` local and untracked.

## Follow-Up Notes

- Plugin install date:
- Project shell install report:
- Paths that need manual merge:
- First feature slug:
- Open questions:
