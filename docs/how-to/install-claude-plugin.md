# How to install the Specorator Claude Code plugin

**Goal:** make Specorator's Claude agents, skills, and slash commands available from any folder you open in Claude Code.

**When to use:** you want the reusable agentic layer globally, without cloning this template into every project first.

**Prerequisites:**

- Node and npm installed (for the `specorator` CLI).
- Claude Code installed and authenticated (for the plugin).
- For the contributor install path only (Option B below): a local checkout of this repository.

## Step 1 — Install the npm CLI

The `specorator` CLI provides `specorator init` (project file seeding), which `/specorator:init` shells out to. Install once globally:

```bash
npm install -g specorator
specorator
```

`specorator` with no arguments prints the `specorator v<version>` banner plus the subcommand list and exits 0 — a quick check that the CLI is on PATH. (A dedicated `--version` flag lands in v0.7.1; until then the banner is the version source.)

No `.npmrc` configuration, no PAT — `specorator` is on npmjs.com (public, unauthenticated). The CLI was migrated from GitHub Packages (`@luis85/agentic-workflow`) to npmjs.com (`specorator`) in v0.7.0 per [ADR-0040](../adr/0040-migrate-npm-publication-to-npmjs-com.md).

## Step 2 — Install the Claude Code plugin

### Option A — Install from GitHub (recommended)

This is the canonical Specorator plugin install. No clone required.

1. In Claude Code, add the marketplace:

   ```text
   /plugin marketplace add Luis85/agentic-workflow
   ```

   Claude Code reads `.claude-plugin/marketplace.json` from the `main` branch of `Luis85/agentic-workflow` and registers the marketplace.

2. Install the plugin:

   ```text
   /plugin install specorator@specorator-marketplace
   /reload-plugins
   ```

3. From the project folder opened in Claude Code, start the guided first-run experience:

   ```text
   /specorator:welcome
   ```

### Option B — Install from a local clone (contributors)

Use this path when iterating on the plugin source itself or working on a Specorator template improvement.

1. Clone or update this repository.
2. Build the plugin package:

   ```bash
   npm run build:claude-plugin
   npm run check:claude-plugin
   ```

3. In Claude Code, add the marketplace from the local checkout:

   ```text
   /plugin marketplace add ./path/to/agentic-workflow
   ```

4. Install the plugin:

   ```text
   /plugin install specorator@specorator-marketplace
   /reload-plugins
   /specorator:welcome
   ```

## Verify

From a shell, confirm the CLI is on PATH:

```bash
specorator
```

The banner on line 1 (`specorator v<version> — Specorator workflow CLI`) is the version source until v0.7.1 ships a dedicated `--version` flag.

From a Claude Code session with the plugin installed, list the marketplace and confirm Specorator commands resolve:

```text
/plugin marketplace list
/specorator:welcome
/specorator:init --dry-run
```

`/specorator:init --dry-run` exercises the CLI shell-out without modifying the project — a green run confirms both halves of the install.

Contributors with a local checkout can additionally smoke-test the plugin directly without going through marketplace install:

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
*Last desk-checked 2026-05-09 — pre-staged on `docs/plugin-first-install` branch ahead of v0.7.0 npm publish migration. Pre-flight smoke test (CLI install + plugin install + `/specorator:init --dry-run`) gates merge.*
