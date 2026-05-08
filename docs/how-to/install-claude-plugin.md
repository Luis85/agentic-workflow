# How to install the Specorator Claude Code plugin

**Goal:** make Specorator's Claude agents, skills, and slash commands available from any folder you open in Claude Code.

**When to use:** you want the reusable agentic layer globally, without cloning this template into every project first.

**Prerequisites:**

- Claude Code installed and authenticated.
- A local checkout of this repository.
- Node and npm installed.

## Steps

1. Clone or update this repository.
2. Build the plugin package:

   ```bash
   npm run build:claude-plugin
   npm run check:claude-plugin
   ```

3. In Claude Code, add the marketplace:

   ```text
   /plugin marketplace add ./path/to/agentic-workflow
   ```

4. Install the plugin:

   ```text
   /plugin install specorator@specorator-marketplace
   /reload-plugins
   ```

5. From the project folder opened in Claude Code, start the guided first-run experience:

   ```text
   /specorator:welcome
   ```

## Verify

From the repository root:

```bash
claude --plugin-dir ./claude-plugin/specorator
```

The Claude Code session starts with the Specorator plugin loaded.

## Plugin vs project files

The plugin makes Specorator's reusable Claude layer available. It does not automatically copy project-local workflow files into the folder you opened during installation, and Claude Code does not currently expose a documented plugin post-install hook for running project setup automatically.

After installing the plugin, run the welcome command first:

```text
/specorator:welcome
```

It runs the initializer in dry-run mode, summarizes the install report, and recommends the next command. When the dry-run looks correct, seed a project shell from the folder opened in Claude Code:

```text
/specorator:init --dry-run
/specorator:init
```

Or from a terminal:

```bash
specorator init --target ./path/to/project --dry-run
specorator init --target ./path/to/project
```

The initializer is safe for established projects by default. Existing files and directories are skipped, not overwritten, and the run writes `.specorator/install-report-*.md` with created and skipped paths.

It also creates `docs/specorator-plugin-experience-checklist.md` when that file is missing. Open the project root as an Obsidian vault and use that checklist to track install, initialization, steering, and daily-use setup.

## Related

- Reference — [`claude-plugin/specorator/README.md`](../../claude-plugin/specorator/README.md) — plugin package contract.
- Checklist — [`specorator-plugin-experience-checklist.md`](../specorator-plugin-experience-checklist.md) — Obsidian-friendly adoption checklist copied into initialized projects.
- Reference — [`plugins/README.md`](../../plugins/README.md) — Specorator's MCP-oriented capability contract layer.
- How-to — [`migrate-to-specorator.md`](./migrate-to-specorator.md) — overlay workflow files on a brownfield project.

---
*Last desk-checked 2026-05-08 against commit `f576f37`.*
