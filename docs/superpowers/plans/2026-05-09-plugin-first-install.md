# Plugin-First Install Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restructure README and install docs so the canonical Specorator install on Claude Code is `npm install -g specorator` (CLI from npmjs.com) plus `/plugin marketplace add Luis85/agentic-workflow` (Claude plugin from GitHub). `git clone` is demoted to a contributor / non-Claude-tool path.

**Architecture:** Two-PR rollout. PR 1 (this plan) covers the canonical install path: `README.md`, `docs/how-to/install-claude-plugin.md`, `claude-plugin/specorator/README.md`. PR 2 (separate plan after PR 1 merges and the new install path is verified) sweeps onboarding, tutorials, and cross-tool framing.

**Tech Stack:** Markdown, `npm run verify` (markdownlint, spell check, link check), npmjs.com (`npm install -g specorator`), Claude Code plugin marketplace (`/plugin marketplace add`).

**Spec:** [`docs/superpowers/specs/2026-05-09-plugin-first-install-design.md`](../specs/2026-05-09-plugin-first-install-design.md)

**Branch:** `docs/plugin-first-install` (off `develop`). Design doc + plan already committed.

**Hard upstream blocker:** ADR-0040 npm publish migration (v0.7.0) — `specorator` must exist on npmjs.com before this PR ships. See [`2026-05-09-npm-publish-migration-design.md`](../specs/2026-05-09-npm-publish-migration-design.md). Edits in Tasks 2–4 are pre-staged on this branch as commits but not pushed; resume by rebasing on develop after v0.7.0 publishes successfully.

---

## Hard pre-flight gate (Task 1)

The spec's pre-flight risk gate must pass before any of the documentation edits ship. If GitHub-direct plugin install fails or `specorator` is not yet on npmjs.com, abort PR 1 and fix the upstream cause. Do not write docs that claim a path that does not work.

The plugin half of the smoke test was confirmed working on 2026-05-09 against `Luis85/agentic-workflow`. The CLI half waits on the v0.7.0 publish.

---

### Task 1: Pre-flight smoke test — CLI install + GitHub-direct plugin install

**Owner:** human (interactive shell + Claude Code session). Cannot be automated.

**Files:** none.

- [ ] **Step 1: Confirm v0.7.0 npm publish migration shipped**

  ```bash
  npm view specorator version --registry https://registry.npmjs.org
  ```

  Expected: `0.7.0` (or later). If E404, the upstream migration has not finished — block until it does.

- [ ] **Step 2: Install the CLI from npmjs.com**

  ```bash
  npm install -g specorator
  specorator
  ```

  Expected: `specorator v<version> — Specorator workflow CLI` banner on line 1, exit 0. No `.npmrc` configuration, no PAT. (A real `--version` flag lands in v0.7.1; until then the no-arg banner is the version source.)

- [ ] **Step 3: Open a fresh Claude Code session in any folder that has no Specorator marketplace registered**

  If unsure, list registered marketplaces first:

  ```text
  /plugin marketplace list
  ```

  If `specorator-marketplace` is present from a prior local install, remove it:

  ```text
  /plugin marketplace remove specorator-marketplace
  ```

- [ ] **Step 4: Add the marketplace from GitHub**

  ```text
  /plugin marketplace add Luis85/agentic-workflow
  ```

  Expected: marketplace registered, manifest pulled from `main` branch. (Already verified working 2026-05-09.)

- [ ] **Step 5: Install the plugin**

  ```text
  /plugin install specorator@specorator-marketplace
  /reload-plugins
  ```

  Expected: plugin loads. The Specorator agents (`analyst`, `pm`, `architect`, `dev`, `qa`, `reviewer`, etc.) and skills (`orchestrate`, `spec:start`, etc.) are visible.

- [ ] **Step 6: Run the welcome + init dry-run**

  ```text
  /specorator:welcome
  /specorator:init --dry-run
  ```

  Expected: welcome guide renders; init dry-run completes (CLI from Step 2 is on PATH so the shell-out succeeds).

- [ ] **Step 7: Decision gate**

  - **All steps green:** proceed to Task 2.
  - **Step 1 / Step 2 fail (CLI not on npmjs.com or not installable):** stop. Block on the v0.7.0 npm publish migration. Do not proceed.
  - **Step 4 / Step 5 fail (plugin install errors):** stop. Capture the exact error, file an issue, and update the design doc to drop GitHub-direct as the primary path.
  - **Step 6 fails with `specorator: command not found`:** Step 2 silently failed or PATH is wrong. Re-verify `which specorator` and the npm global bin location.

---

### Task 2: Rewrite README "Get Started In 5 Minutes"

**Files:**
- Modify: `README.md` (lines 13–27 and the surrounding status block on line 9).

- [ ] **Step 1: Read current `README.md`**

  Confirm the lines to be replaced still match what the design assumes. The current Get Started block is:

  ````markdown
  ## Get Started In 5 Minutes

  ```bash
  git clone https://github.com/Luis85/agentic-workflow.git my-project
  cd my-project
  npm install
  npm run verify
  claude
  ```

  Then say:

  > let's start a feature: user login with email and password

  Claude Code runs the conversational path, asks the stage-gate questions, and writes artifacts under `specs/<feature>/`.
  ````

- [ ] **Step 2: Replace the Get Started block with the two-step install flow**

  Edit `README.md` to replace the entire `## Get Started In 5 Minutes` section with:

  ````markdown
  ## Get Started In 5 Minutes

  Two one-line installs — npm CLI plus Claude Code plugin. No `.npmrc` configuration, no PAT.

  In your shell:

  ```bash
  npm install -g specorator
  ```

  In Claude Code:

  ```text
  /plugin marketplace add Luis85/agentic-workflow
  /plugin install specorator@specorator-marketplace
  /reload-plugins
  /specorator:welcome
  /specorator:init
  ```

  The npm CLI provides `specorator init` (project file seeding); the plugin provides the Claude agents, skills, and slash commands. `/specorator:welcome` runs the initializer in dry-run mode and recommends the next command. `/specorator:init` is non-destructive: existing files are skipped, and a report lands at `.specorator/install-report-*.md`.

  Then say:

  > let's start a feature: user login with email and password

  Claude Code runs the conversational path, asks the stage-gate questions, and writes artifacts under `specs/<feature>/`.

  ### Other tools or hacking on the template

  - **Codex, Cursor, Aider, Copilot, Gemini** — those tools cannot load Claude Code plugins. Use the [tool guides](#tool-guides), which assume a cloned template.
  - **Improving Specorator itself** — clone the repository, run `npm install`, and use the local install path documented in [`docs/how-to/install-claude-plugin.md`](docs/how-to/install-claude-plugin.md#option-b--install-from-a-local-clone-contributors).
  ````

- [ ] **Step 3: Update the status block on line 9 and the version badge on line 3**

  Bump the version badge in line 3 from `v0.6.2` to `v0.7.0` (or whatever current shipped version is — read `package.json#version` first).

  Replace the line starting `> **Status:**` with the post-migration posture:

  ```markdown
  > **Status:** v0.7.0 — npm publication migrated from GitHub Packages (`@luis85/agentic-workflow`) to npmjs.com as `specorator` (unscoped, public, no auth). Plugin-first install is now the canonical Claude Code path: `npm install -g specorator` + `/plugin marketplace add Luis85/agentic-workflow`. Trusted publishing via OIDC is deferred per [ADR-0041](docs/adr/0041-defer-npmjs-trusted-publishing.md) (tracking [#411](https://github.com/Luis85/agentic-workflow/issues/411)) — v0.7.x publishes via classic `NPM_TOKEN` and ships without npm provenance attestations until the trusted publisher path is unblocked. The GitHub Release tarball asset still carries a sigstore attestation. v0.6.2 patched the Layer 1 readiness `refs/heads/main` lookup. v0.6.1 shipped Specorator as a Claude Code plugin. v0.6.0 introduced the Astro 6 product page. Claude Code is first-class; Codex, Cursor, Aider, Copilot, and Gemini have Markdown-based walkthroughs and use the cloned template.
  ```

  Note: the v0.7.0 npm publish migration PR may have already updated this status block. If so, this task only needs to add the install-path framing if it is missing. Read the file first. The OIDC/provenance posture above mirrors the live README post-ADR-0041 — do not roll back to a "Trusted Publishing emits provenance" claim while #411 is open.

- [ ] **Step 4: Run `npm run verify`**

  ```bash
  npm run verify
  ```

  Expected: green. If markdownlint or spell check fails on the new content, fix in place. Common issues:
  - Backticks around plugin commands must use the language tag `text`, not bash.
  - The internal anchor `#tool-guides` must match the existing `## Tool Guides` heading.
  - `/specorator:welcome` and `/specorator:init` must already be in the spell-check allowlist (they are; v0.6.1 added them).

- [ ] **Step 5: Commit**

  ```bash
  git add README.md
  git commit -m "docs(install): lead README with plugin-first install"
  ```

---

### Task 3: Restructure `docs/how-to/install-claude-plugin.md`

**Files:**
- Modify: `docs/how-to/install-claude-plugin.md` (full rewrite of the Steps section and adjacent Verify section).

- [ ] **Step 1: Read current `docs/how-to/install-claude-plugin.md`**

  Confirm the current shape: prerequisites list, Steps section (clone → build → marketplace add local → install → welcome), Verify section (claude --plugin-dir), Plugin vs project files section, Related section.

- [ ] **Step 2: Replace the Prerequisites + Steps + Verify sections**

  Edit the file to replace from the `**Prerequisites:**` line through the end of the `## Verify` section with:

  ````markdown
  **Prerequisites:**

  - Node and npm installed (for the `specorator` CLI).
  - Claude Code installed and authenticated (for the plugin).
  - For the contributor install path only: a local checkout of this repository.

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

  3. Start the guided first-run experience from the project folder opened in Claude Code:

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
  ````

- [ ] **Step 3: Leave the `## Plugin vs project files` and `## Related` sections unchanged**

  Both sections still apply to either install path. Confirm they are below the rewritten section and untouched.

- [ ] **Step 4: Update the desk-check footer**

  The last line currently reads `*Last desk-checked 2026-05-08 against commit `f576f37`.*`. Replace with:

  ```markdown
  *Last desk-checked 2026-05-09 against commit `<HEAD-SHA>` — pre-flight smoke test (Task 1) confirmed GitHub-direct install works against `Luis85/agentic-workflow` on `main`.*
  ```

  Replace `<HEAD-SHA>` with the short SHA of the latest develop commit (`git rev-parse --short origin/develop`).

- [ ] **Step 5: Run `npm run verify`**

  ```bash
  npm run verify
  ```

  Expected: green.

- [ ] **Step 6: Commit**

  ```bash
  git add docs/how-to/install-claude-plugin.md
  git commit -m "docs(install): lead install-claude-plugin with GitHub-direct path"
  ```

---

### Task 4: Reorder `claude-plugin/specorator/README.md` Local install test section

**Files:**
- Modify: `claude-plugin/specorator/README.md` (lines 34–51).

- [ ] **Step 1: Read current `claude-plugin/specorator/README.md`**

  Confirm the current `## Local install test` section leads with `claude --plugin-dir ./claude-plugin/specorator`, then shows the local-marketplace path.

- [ ] **Step 2: Replace the `## Local install test` section**

  Edit the file to replace the section with:

  ```markdown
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

  The CLI is on npmjs.com (public, no auth, no `.npmrc` config) per [ADR-0040](../../adr/0040-migrate-npm-publication-to-npmjs-com.md). The plugin marketplace pulls from the GitHub repository directly.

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

  Installing the plugin makes the reusable Claude layer available. Claude Code does not currently expose a documented plugin post-install hook for running project setup automatically, so `/specorator:welcome` is the first-run guide. It dry-runs initialization, summarizes the report, and recommends the next workflow entry point.

  To create durable project files in the folder opened in Claude Code, run:

  ```text
  /specorator:init --dry-run
  /specorator:init
  ```

  The initializer is non-destructive by default. Existing files are skipped and listed in `.specorator/install-report-*.md` so established projects can merge Specorator guidance intentionally.
  ```

- [ ] **Step 3: Run `npm run verify`**

  ```bash
  npm run verify
  ```

  Expected: green. If `npm run check:claude-plugin` fails because the plugin README content was inspected for shape, audit `scripts/check-claude-plugin.ts` and adjust the rewrite to keep its assertions satisfied (the check should treat README content as informational, not structural — confirm before working around it).

- [ ] **Step 4: Commit**

  ```bash
  git add claude-plugin/specorator/README.md
  git commit -m "docs(plugin): lead claude-plugin README with GitHub-direct install"
  ```

---

### Task 5: Push branch and open PR

**Files:** none.

- [ ] **Step 1: Push topic branch**

  ```bash
  git push -u origin docs/plugin-first-install
  ```

- [ ] **Step 2: Open the PR**

  ```bash
  gh pr create --base develop --head docs/plugin-first-install \
    --title "docs(install): lead with plugin-first install path" \
    --body "$(cat <<'EOF'
  ## Summary

  Restructure README and install docs so `/plugin marketplace add Luis85/agentic-workflow` is the canonical Specorator install for Claude Code. `git clone` is demoted to a contributor / non-Claude-tool path, not removed.

  Implements PR 1 of the two-PR rollout in [`docs/superpowers/specs/2026-05-09-plugin-first-install-design.md`](../blob/develop/docs/superpowers/specs/2026-05-09-plugin-first-install-design.md). PR 2 (secondary doc sweep — onboarding, tutorials, cross-tool framing) follows after this PR merges and the new install path is verified on `main`.

  ### Changes

  - `README.md` "Get Started In 5 Minutes" rewritten as a 5-step plugin install flow; new "Other tools or hacking on the template" subsection links to the clone path.
  - `docs/how-to/install-claude-plugin.md` restructured: GitHub-direct first, local-clone second.
  - `claude-plugin/specorator/README.md` install paths reordered to lead with GitHub-direct.
  - Status block updated to mention plugin-first install posture.
  - Design doc committed: `docs/superpowers/specs/2026-05-09-plugin-first-install-design.md`.

  ### Pre-flight verified

  Smoke test from a clean Claude Code session against `Luis85/agentic-workflow`:

  - `/plugin marketplace add Luis85/agentic-workflow` ✓
  - `/plugin install specorator@specorator-marketplace` + `/reload-plugins` ✓
  - `/specorator:welcome` ✓

  ### Out of scope

  Onboarding, tutorial, and cross-tool docs land in PR 2 once this PR merges and the install path is verified on `main`.

  ## Test plan

  - [x] `npm run verify` green locally.
  - [ ] CI green on this PR.
  - [ ] Post-merge: re-run pre-flight smoke against `main` from a fresh Claude Code session.

  🤖 Generated with [Claude Code](https://claude.com/claude-code)
  EOF
  )"
  ```

- [ ] **Step 3: Capture PR URL**

  Note the URL printed by `gh pr create`. Watch CI:

  ```bash
  gh pr checks <PR-NUMBER> --watch
  ```

  Expected: all checks green (Verify, markdownlint, spell check, Conventional Commits PR title, CodeQL, Scorecard, GitGuardian, secrets, dep review).

- [ ] **Step 4: Address any review feedback**

  Per `.claude/memory/feedback_pr_review_loop.md`, re-request review after every push. If a reviewer flags a wording issue, fix and push; if they flag a structural issue (e.g. clone path is too buried), revisit the design doc before changing the plan.

---

### Task 6: Post-merge verification

**Files:** none.

- [ ] **Step 1: Wait for PR merge**

  Do not start until PR 1 is merged into `develop` and (eventually) into `main` via the next release-prep PR.

- [ ] **Step 2: Re-run the pre-flight smoke test against `main`**

  From a clean Claude Code session with no Specorator marketplace registered:

  ```text
  /plugin marketplace remove specorator-marketplace   # if previously registered
  /plugin marketplace add Luis85/agentic-workflow
  /plugin install specorator@specorator-marketplace
  /reload-plugins
  /specorator:welcome
  ```

  Expected: same outcome as Task 1, now reflecting the merged docs on `main`.

- [ ] **Step 3: Open PR 2 (secondary sweep) only after Step 2 passes**

  PR 2 is a separate plan. Do not bundle.

---

## Self-review checklist (already run before handoff)

- **Spec coverage:** every section of the design's "PR 1 — Canonical install path" has a task. PR 2 deliberately deferred (own plan, post-merge of PR 1).
- **Placeholder scan:** none. All edits show full replacement content. The single dynamic placeholder is `<HEAD-SHA>` in Task 3 Step 4 — engineer resolves with `git rev-parse --short origin/develop`.
- **Type / command consistency:** marketplace add command is the literal `Luis85/agentic-workflow` form everywhere. `/plugin install specorator@specorator-marketplace`, `/reload-plugins`, `/specorator:welcome`, `/specorator:init` are spelled identically across all three doc edits.
