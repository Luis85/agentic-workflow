---
title: "Specorator Claude Code Plugin User Manual"
folder: "docs/user-manuals"
description: "End-user guide for installing, initializing, using, and maintaining the Specorator Claude Code plugin."
manual_type: user-manual
audience: "Claude Code users"
status: active
product: specorator
content_surface: obsidian-and-astro
last_reviewed: 2026-05-09
---
# Specorator Claude Code Plugin User Manual

Use this manual when you want to adopt Specorator as a user, not when you are changing the template internals. It assumes you will install the npm CLI, install the Claude Code plugin, initialize a project shell, and then use the Specorator workflow through Claude Code.

## Quick Start

Install the CLI once:

```bash
npm install -g specorator
specorator --version
```

Install the plugin in Claude Code:

```text
/plugin marketplace add Luis85/agentic-workflow
/plugin install specorator@specorator-marketplace
/reload-plugins
/specorator:welcome
```

Initialize the folder currently open in Claude Code after the dry-run looks right:

```text
/specorator:init --dry-run
/specorator:init
```

For the focused installation recipe, see [How to install the Specorator Claude Code plugin](../how-to/install-claude-plugin.md).

## What You Installed

Specorator has two user-facing pieces:

- The `specorator` npm CLI seeds project files such as `AGENTS.md`, `CLAUDE.md`, `memory/constitution.md`, `docs/steering/`, and `docs/specorator-plugin-experience-checklist.md`.
- The Claude Code plugin provides agents, skills, and slash commands under `/specorator:*`, `/spec:*`, `/adr:*`, `/glossary:*`, and related workflow namespaces.

The plugin does not automatically overwrite project files. Initialization is intentionally non-destructive: existing paths are skipped, and an install report is written under `.specorator/`.

## First Run

1. Open the target project folder in Claude Code.
2. Run `/specorator:welcome`.
3. Read the dry-run summary.
4. Run `/specorator:init --dry-run` if you want another preview.
5. Review `.specorator/install-report-*.md`.
6. Run `/specorator:init` only when the skipped and created paths look correct.
7. Open `docs/specorator-plugin-experience-checklist.md` and check off the setup items as you complete them.

After initialization, fill these files before serious feature work:

- `memory/constitution.md` - project principles and non-negotiable constraints.
- `docs/steering/product.md` - product purpose, users, and outcomes.
- `docs/steering/tech.md` - stack, commands, deployment, and local development expectations.
- `docs/steering/quality.md` - verification expectations and quality bar.

## Daily Workflow

Start a feature from Claude Code with natural language:

```text
let's start a feature: <short description>
```

Or use the explicit command path:

```text
/spec:start <feature-slug>
```

Specorator writes feature artifacts under `specs/<feature-slug>/`. The key state file is `specs/<feature-slug>/workflow-state.md`; read it first when resuming work or switching tools.

Use the stage gates as written:

1. Idea - define intent.
2. Research - gather context and constraints.
3. Requirements - write testable EARS requirements.
4. Design - decide UX, UI, and architecture.
5. Specification - lock implementation behavior.
6. Tasks - break the work into traceable steps.
7. Implementation - change files from accepted specs.
8. Testing - verify behavior.
9. Review - inspect risks and traceability.
10. Release - prepare release evidence.
11. Retrospective - capture learning before closing the work.

The full method is defined in [Specorator workflow](../specorator.md). A guided first pass is available in [Drive your first feature end-to-end](../tutorials/first-feature.md).

## Working in Obsidian

Open the project root as an Obsidian vault. Specorator files are ordinary Markdown, and this manual uses flat frontmatter so Obsidian Properties can display the key metadata.

Use source mode for workflow files with nested frontmatter, especially `workflow-state.md` files. Obsidian Properties does not support nested maps cleanly, and flattening those maps can break repository checks.

Recommended Obsidian starting points:

- `docs/specorator-plugin-experience-checklist.md` - adoption checklist.
- `docs/README.md` - documentation hub.
- `specs/<feature-slug>/workflow-state.md` - current feature state.
- `docs/glossary/` - project language.
- `docs/adr/` - decisions.

See [Obsidian metadata compatibility](../obsidian-metadata.md) for the repository metadata rules.

## Verification

Use the project verification command before commits and pull requests. In this repository, the full gate is:

```bash
npm run verify
```

For a downstream project, use the command documented in that project's `docs/steering/quality.md` or `AGENTS.md`. If no single command exists, run the smallest set that proves the changed behavior and record exactly what passed.

## Troubleshooting

If `specorator --version` fails, reinstall the npm package and confirm your global npm bin directory is on `PATH`.

If `/specorator:welcome` is missing, run `/plugin marketplace list`, reinstall `specorator@specorator-marketplace`, and then run `/reload-plugins`.

If initialization skipped more files than expected, open `.specorator/install-report-*.md`. Existing files are skipped by design; merge the generated guidance manually only where it improves the project.

If a feature is paused or the next step is unclear, open `specs/<feature-slug>/workflow-state.md` and follow [How to resume a paused feature](../how-to/resume-paused-feature.md).

## Maintenance

Update the CLI and plugin when a new Specorator release lands:

```bash
npm install -g specorator@latest
specorator --version
```

Then reinstall or update the Claude Code plugin from the marketplace and run:

```text
/reload-plugins
/specorator:welcome
```

After updating, run a dry-run initializer before applying new project shell files:

```text
/specorator:init --dry-run
```

## References

- [Repository README](../../README.md)
- [Specorator documentation hub](../README.md)
- [How to install the Specorator Claude Code plugin](../how-to/install-claude-plugin.md)
- [Specorator Claude Code plugin package contract](../../claude-plugin/specorator/README.md)
- [Specorator plugin experience checklist](../specorator-plugin-experience-checklist.md)
- [Specorator workflow](../specorator.md)
- [Slash command inventory](../slash-commands.md)
- [Persona onboarding](../onboarding/personas.md)
- [Obsidian metadata compatibility](../obsidian-metadata.md)
