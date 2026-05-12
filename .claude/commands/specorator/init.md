---
description: Create a safe Specorator project shell in the current folder without overwriting existing project files.
argument-hint: "[--target <dir>] [--dry-run]"
allowed-tools: [Bash, Read]
model: sonnet
---

# /specorator:init

Create durable Specorator project files in the folder opened in Claude Code.

## Inputs

- `$ARGUMENTS` — optional `--target <dir>` and `--dry-run` flags.

## Procedure

1. Run:

   ```bash
   specorator init $ARGUMENTS
   ```

2. Read the generated `.specorator/install-report-*.md`.
3. Report:
   - created paths
   - skipped existing paths
   - any manual merge work needed for existing `AGENTS.md`, `CLAUDE.md`, `docs/`, `templates/`, or steering files

## Safety

- The initializer is non-destructive by default.
- Existing files and directories are skipped, not overwritten.
- Use `--dry-run` first in established projects when the expected file surface is unclear.
