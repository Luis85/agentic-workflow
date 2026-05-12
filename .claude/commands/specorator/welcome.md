---
description: Show the first-run guide after installing the Specorator Claude Code plugin.
argument-hint: "[--target <dir>]"
allowed-tools: [Bash, Read]
model: sonnet
---

# /specorator:welcome

Guide a newly installed Specorator plugin user through the first project setup.

## Inputs

- `$ARGUMENTS` — optional `--target <dir>` for the project root. Default to the folder opened in Claude Code.

## Procedure

1. Confirm the current target folder:

   ```bash
   pwd
   ```

   If `$ARGUMENTS` contains `--target <dir>`, use that folder in the commands below.

2. Check whether the durable project shell already exists:

   ```bash
   specorator init $ARGUMENTS --dry-run
   ```

3. Read the generated `.specorator/install-report-*.md` from the dry run.
4. Give the user a short first-run path:
   - If most paths would be created, recommend `/specorator:init $ARGUMENTS`.
   - If many paths are skipped, explain that the project is established and the skipped files should be manually merged where relevant.
   - Point them to `docs/specorator-plugin-experience-checklist.md` after initialization.
   - Recommend the next workflow entry point:
     - `/stock-taking:start <slug>` for brownfield projects that need inventory first.
     - `/scaffold:start <slug>` for source-led onboarding from collected docs.
     - `/discovery:start <slug>` when the product idea still needs shaping.
     - `/spec:start <feature-slug>` when a feature is ready to specify.

## Output

End with a compact checklist:

- plugin loaded
- dry-run report path
- whether `/specorator:init` is safe to run now
- expected checklist path
- recommended next command

## Safety

- Do not run `/specorator:init` automatically.
- Do not overwrite or edit existing project files.
- Treat the dry-run report as advisory until the user confirms the initialization step.
