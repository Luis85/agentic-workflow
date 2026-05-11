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
specorator --version
```

`specorator --version` prints the installed version (e.g. `specorator v0.7.1`) and exits 0 — a quick, `set -e`-safe check that the CLI is on PATH.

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

The marketplace entry's `source` is a `git-subdir` reference pinned to the orphan branch `dist/claude-plugin` of this repository (per [ADR-0043](../adr/0043-distribute-claude-plugin-bundle-from-orphan-dist-branch.md)). That branch is rebuilt by [`.github/workflows/publish-claude-plugin.yml`](../../.github/workflows/publish-claude-plugin.yml) on every push to `main`. Run `/plugin marketplace update` after upstream releases to pick up new skills, agents, and commands.

### Option B — Install from a local clone (contributors)

Use this path when iterating on the plugin source itself or working on a Specorator template improvement. The plugin bundle (`claude-plugin/specorator/{agents,skills,commands,.claude-plugin}/` and `.mcp.json`) is **gitignored** on `develop` and `main` per [ADR-0043](../adr/0043-distribute-claude-plugin-bundle-from-orphan-dist-branch.md), so a fresh checkout has no bundle on disk until you build it.

1. Clone or update this repository.
2. Build the plugin bundle from canonical `.claude/{agents,skills,commands}/` + `.mcp.json` sources, then verify shape:

   ```bash
   npm run build:claude-plugin
   npm run check:claude-plugin
   ```

3. Smoke-test the plugin against the local bundle without going through marketplace install:

   ```bash
   claude --plugin-dir ./claude-plugin/specorator
   ```

   The Claude Code session starts with the Specorator plugin loaded.

The "Install from a local marketplace" path still works (`/plugin marketplace add ./path/to/agentic-workflow`), but it resolves the marketplace's `git-subdir` source against the public `dist/claude-plugin` branch — so local edits to canonical `.claude/` sources do **not** flow through that path. Use `claude --plugin-dir ./claude-plugin/specorator` after `npm run build:claude-plugin` to test local edits.

## Verify

From a shell, confirm the CLI is on PATH:

```bash
specorator --version
```

Prints `specorator v<version>` and exits 0.

From a Claude Code session with the plugin installed, list the marketplace and confirm Specorator commands resolve:

```text
/plugin marketplace list
/specorator:welcome
/specorator:init --dry-run
```

`/specorator:init --dry-run` exercises the CLI shell-out without modifying the project — a green run confirms both halves of the install.

Contributors with a local checkout can smoke-test the plugin directly without going through marketplace install — see Option B above. The smoke-test requires `npm run build:claude-plugin` first because the bundle is gitignored on `develop`/`main`.

### End-to-end test in an empty folder

After installing on a fresh machine — or any time you want to confirm both install paths resolve against the published release — run both checks in an empty directory. Each path exercises an independent half of the v0.8.0 surface ([ADR-0040](../adr/0040-migrate-npm-publication-to-npmjs-com.md) + [ADR-0043](../adr/0043-distribute-claude-plugin-bundle-from-orphan-dist-branch.md) + ADR-0044 — see [main](https://github.com/Luis85/agentic-workflow/blob/main/docs/adr/0044-restore-npmjs-trusted-publishing.md) until the develop backmerge lands).

**1. CLI install (npm package).**

```bash
mkdir specorator-test && cd specorator-test
npm install -g specorator
specorator --version            # → "specorator v0.8.0" (or current)
specorator init --dry-run       # → install report, no files written
specorator init                 # → seeds project shell; existing files skipped
```

Sanity-check that the published package carries a sigstore provenance attestation:

```bash
npm view specorator dist.attestations
# { url: '.../-/npm/v1/attestations/specorator@<version>',
#   provenance: { predicateType: 'https://slsa.dev/provenance/v1' } }
```

**2. Claude Code plugin install (marketplace + orphan dist branch).**

Open Claude Code in the same empty folder, then in the session:

```text
/plugin marketplace add Luis85/agentic-workflow
/plugin install specorator@specorator-marketplace
/reload-plugins
/specorator:welcome
```

This is the end-to-end test for the orphan `dist/claude-plugin` branch. Claude Code reads `.claude-plugin/marketplace.json` from `main`, sees the `git-subdir` source pinned to `dist/claude-plugin`, sparse-clones that branch, and loads `claude-plugin/specorator/` from the CI-built tree. A green `/specorator:welcome` confirms the orphan-branch distribution is functional.

If you've installed Specorator on this machine before, run `/plugin marketplace update` first so Claude Code re-resolves the marketplace source.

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
*Last desk-checked 2026-05-10 — refreshed for ADR-0043 (orphan `dist/claude-plugin` branch + `git-subdir` marketplace source). Marketplace install pulls the bundle from the dist branch; contributor smoke-test now requires `npm run build:claude-plugin` first because the bundle is gitignored on `develop`/`main`.*
