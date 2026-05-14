---
number: 444
kind: issue
type: issue
type_locked: false
title: "research: Claude plugin developer best-practices audit — gaps, standards, refactor opportunities"
aliases:
  - "research: Claude plugin developer best-practices audit — gaps, standards, refactor opportunities"
state: open
state_reason: null
url: https://github.com/Luis85/agentic-workflow/issues/444
author: Luis85
labels:
  - enhancement
  - P2
  - track:specorator-improvement
  - research
  - exploration
  - architecture
milestone: null
assignees: []
created_at: 2026-05-09T22:43:03Z
updated_at: 2026-05-10T11:29:07Z
closed_at: null
comments_count: 1
events_count: 0
locked: false
feature_slug: null
stage: null
roadmap_status: planned
draft: null
merged: null
merged_at: null
merge_commit_sha: null
base_ref: null
head_ref: null
review_count: null
review_comments_count: null
commit_count: null
changed_files: null
additions: null
deletions: null
tags:
  - enhancement
  - P2
  - track:specorator-improvement
  - research
  - exploration
  - architecture
  - kind/issue
  - type/issue
  - status/planned
---

Source: https://github.com/Luis85/agentic-workflow/issues/444

## Context

Audit of Specorator's plugin surface against Claude Code plugin developer standards (May 2026). Research sources:
- Official docs: [plugins](https://code.claude.com/docs/en/plugins), [plugins-reference](https://code.claude.com/docs/en/plugins-reference), [hooks](https://code.claude.com/docs/en/hooks), [skills](https://code.claude.com/docs/en/skills), [plugin-marketplaces](https://code.claude.com/docs/en/plugin-marketplaces)
- [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) — 35 internal + external plugins studied
- Full read of `scripts/build-claude-plugin.ts`, `scripts/check-claude-plugin.ts`, `.claude/settings.json`
- Full audit of all 37 SKILL.md files

---

## Executive Summary

Specorator's plugin build pipeline (`build:claude-plugin`) generates a structurally correct package at `claude-plugin/specorator/` — `plugin.json` in the right place, agents/skills/commands at plugin root. However, four distributable components are missing from the generated package: `hooks/hooks.json`, `monitors/monitors.json`, `settings.json`, and `.mcp.json`. Two active enforcement hooks exist in `.claude/settings.json` but are not bundled into the plugin and are therefore lost for all adopters. Additionally, 4 of 37 skills have no YAML `description` field and are effectively invisible to the runtime, and 0 of 37 skills use `disable-model-invocation`, leaving 13 conductor skills at false-positive auto-trigger risk.

---

## 1. Current plugin package — what the build generates

**Output location:** `claude-plugin/specorator/`

**Generated `plugin.json` fields:**
```json
{
  "name": "specorator",
  "version": "0.7.0",
  "description": "Spec-driven agentic software development workflow for Claude Code.",
  "author": { "name": "Luis Mendez" },
  "repository": "https://github.com/Luis85/agentic-workflow",
  "license": "MIT"
}
```

**Directories generated (copied from `.claude/`):**
- `agents/` — 36+ agent .md files ✓
- `skills/` — 30+ skill dirs ✓
- `commands/` — with `specorator/` prefix stripped ✓

**What the validator (`check:claude-plugin`) checks:**
- `plugin.json` exists with required string fields ✓
- `marketplace.json` exists with valid structure ✓
- `README.md` exists with folder frontmatter ✓
- `agents/`, `skills/`, `commands/` exist and are non-empty ✓

**What the validator does NOT check (gaps):**
- Presence of `hooks/hooks.json` ✗
- Presence of `monitors/monitors.json` ✗
- Presence of `settings.json` at plugin root ✗
- Presence of `.mcp.json` ✗
- Quality or completeness of skill `description` fields ✗
- Whether hooks in `.claude/settings.json` have been migrated ✗

---

## 2. Structural gaps vs. canonical Claude Code plugin standard

| Component | Standard location | Current state | Risk |
|---|---|---|---|
| `hooks/hooks.json` | Plugin root | Lives in `.claude/settings.json` — not bundled | Adopters get no enforcement hooks |
| `monitors/monitors.json` | `experimental` in `plugin.json` | Not present | Operational bots not discoverable |
| `settings.json` (plugin default agent) | Plugin root | Not generated | No default agent experience for adopters |
| `.mcp.json` | Plugin root | Not present | Planned MCP Server (issue [[316-feat-add-specorator-mcp-server-v1-capability-broker-for]]) has no config home |
| `bin/` | Plugin root → added to Bash PATH | Not present | Scripts not accessible in Claude tool context |
| `$schema` field | `plugin.json` | Missing | No JSON Schema validation for the manifest itself |
| `homepage` field | `plugin.json` | Missing | Reduces marketplace discoverability |
| `keywords` field | `plugin.json` | Missing | Reduces marketplace search ranking |
| `category` | `marketplace.json` plugin entry | Unknown — needs audit | Required for official marketplace display |

**Critical anti-pattern (officially documented):**

> _"Common mistake: Don't put `commands/`, `agents/`, `skills/`, or `hooks/` inside the `.claude-plugin/` directory. Only `plugin.json` goes inside `.claude-plugin/`."_

The project correctly places `plugin.json` inside `.claude-plugin/` — this part is right. All other directories are at plugin root — also correct. The structural issue is that `hooks/hooks.json` is simply absent, not misplaced.

---

## 3. Hooks not bundled — two active hooks in wrong location

**Current hooks in `.claude/settings.json` that should be in `claude-plugin/specorator/hooks/hooks.json`:**

**Hook 1 — SessionStart: memory reminder**
```json
{
  "matcher": "*",
  "hooks": [{
    "type": "command",
    "command": "test -f .claude/memory/MEMORY.md && echo '[memory] Read ...' || true"
  }]
}
```

**Hook 2 — PreToolUse: branch guard**
```json
{
  "matcher": "Bash",
  "hooks": [{
    "type": "command",
    "command": "... [Python-based guard that blocks commits to main/develop] ..."
  }]
}
```

When adopters install Specorator as a plugin, neither hook is bundled. Branch protection and memory reminders are therefore manual setup steps — not automatic. This is the most impactful gap for adopters.

### Hook system depth — what's available but unused

The Claude Code hook system is far richer than the project currently uses. **28 lifecycle events** are available (third-party articles commonly cite 12 or 21 — verify against official source):

**Blocking events (exit code `2` blocks; exit `1` is a non-blocking error — inverts standard Unix convention):**
`UserPromptSubmit`, `UserPromptExpansion`, `PreToolUse`, `PermissionRequest`, `PostToolBatch`, `SubagentStop`, `TaskCreated`, `TaskCompleted`, `Stop`, `TeammateIdle`, `ConfigChange`, `WorktreeCreate`, `PreCompact`, `Elicitation`, `ElicitationResult`

**Non-blocking events:**
`SessionStart`, `Setup`, `PostToolUse`, `PostToolUseFailure`, `Notification`, `SubagentStart`, `StopFailure`, `InstructionsLoaded`, `CwdChanged`, `FileChanged`, `WorktreeRemove`, `PostCompact`, `SessionEnd`

**Five handler types (not the four commonly cited):**
1. `command` — shell command, stdout parsed as JSON
2. `http` — POST to URL; response JSON controls block/allow (added Feb 2026)
3. `mcp_tool` — calls a tool on a configured MCP server
4. `prompt` — LLM evaluation returning yes/no
5. `agent` — spawns a subagent with tools (experimental)

**Non-obvious critical behavior:**
- Exit code `2` = blocking. Exit `1` = **non-blocking** (execution continues). This inverts the standard Unix convention. Hook scripts that `exit 1` on invalid input are **silently passing through** — a common bug.
- `asyncRewake: true` — runs hook in background but lets it issue a blocking veto after the fact by exiting with code `2`. Enables non-blocking monitoring with optional veto.
- `once: true` — runs exactly once per session then removes itself.

**Opportunities for Specorator-specific hooks:**
- `WorktreeCreate` / `WorktreeRemove` — validate worktree naming against `docs/worktrees.md` conventions
- `PostToolBatch` — inject quality gate summary after each agentic batch
- `PreCompact` — snapshot workflow state before context compaction
- `PostToolUse` on Write/Edit — trigger `verify:changed` automatically
- `UserPromptSubmit` — inject MEMORY.md context reminder (replaces current SessionStart approach)

### Hook security (new findings)

Four documented injection vectors from Lasso Security research:
1. **Instruction override** — explicit "ignore previous" in files Claude reads
2. **Role-playing/jailbreaks** in source code comments
3. **Encoding/obfuscation** — Base64, homoglyph chars, zero-width Unicode bypass regex
4. **Context manipulation** — false authority claims (`ADMIN MESSAGE FROM ANTHROPIC:`)

Known CVEs: CVE-2025-54795 (whitelisted commands like `echo` can inject arbitrary shell instructions without confirmation prompts).

For `http` hooks, `allowedEnvVars` silently empties any `$VAR` not in the allowlist — it does not error or expose the variable. A header with a missing `allowedEnvVars` entry sends an empty auth token with no error message.

---

## 4. Skill progressive disclosure — full audit results

**Token budget mechanics (exact figures from official source):**
- Per-skill description cap: **1,536 characters** (description + when_to_use combined)
- Global budget: **1% of context window**, fallback to **8,000 characters**
- At 200K context: ~2,000 tokens (~8,000 chars) for ALL 37 skill descriptions combined
- When budget exceeded: descriptions for low-use skills are **dropped entirely** — skills become invisible for auto-invocation but still work via explicit `/name` call
- `disable-model-invocation: true` removes the skill from listing completely — recovers budget

**Audit of all 37 SKILL.md files:**

| Status | Count |
|---|---|
| GOOD description (trigger-aware, specific) | 32 |
| WEAK / MISSING description | 4 |
| Has `disable-model-invocation` | 0 |

**4 skills with missing YAML `description` field (runtime cannot auto-trigger or scan these):**

| Skill | Issue | Recommended fix |
|---|---|---|
| `new-adr` | No `description:` field | Add: "File a new Architecture Decision Record. Allocates next number, scaffolds from template. Use when recording hard-to-reverse decisions or architectural choices." |
| `review-fix` | No `description:` field | Add: "Turn a review finding into an isolated worktree and implementation plan. Use when addressing specific review feedback or R-xxx finding IDs." |
| `verify` | No `description:` field | Add: "Run the complete pre-PR quality gate. Use before opening a PR, when verify gate is red, or to check repository health." |
| `project-run` | Has prose header but no YAML `description:` field | Move existing description text into YAML frontmatter `description:` key |

**13 conductor skills with false-positive auto-trigger risk (no `disable-model-invocation`):**
`discovery-sprint`, `orchestrate`, `sales-cycle`, `stock-taking`, `project-run`, `project-scaffolding`, `portfolio-track`, `roadmap-management`, `issue-breakdown`, `issue-draft`, `tackle-issue`, `project-review`, `quality-assurance`

These will auto-trigger when users casually mention keywords like "sprint", "orchestrate", "portfolio", "scaffold", "review" in non-conductor contexts.

**`disable-model-invocation: true` is both a guard AND a budget optimization.** When set, the skill's description is never included in the context listing — recovering its ~100-token slot for other skills. For conductor skills that are always explicitly invoked, this is free budget recovery.

---

## 5. Official marketplace — what real plugins look like

**Surprising finding from studying `anthropics/claude-plugins-official` (35 internal plugins):**
Anthropic's own production plugins use minimal manifests. Most have only `name`, `description`, and `author`. **`version` is intentionally omitted** on most internal plugins — this means every commit SHA becomes a new version (rolling updates).

```json
{
  "name": "hookify",
  "description": "Easily create hooks to prevent unwanted behaviors by analyzing conversation patterns",
  "author": { "name": "Anthropic", "email": "support@anthropic.com" }
}
```

**The manifest is entirely optional.** Claude Code auto-discovers all components from default directory locations. The manifest is only needed for: custom paths, `userConfig`, `channels`, `dependencies`, or metadata for marketplace display.

**`marketplace.json` plugin entry schema** (needed for marketplace listing):
```json
{
  "name": "specorator",
  "description": "Spec-driven agentic software development workflow",
  "version": "1.0.0",
  "author": { "name": "Luis Mendez" },
  "source": "./claude-plugin/specorator",
  "category": "development",
  "strict": false
}
```

Valid `category` values: `development`, `productivity`, `security`, `database`, `deployment`, `design`, `monitoring`, `location`, `learning`

Valid `source` types: local path string, `"url"` (git), `"git-subdir"`, `"github"`, `"npm"`

**Add `$schema` to `plugin.json` for IDE validation:**
```json
{
  "$schema": "https://json.schemastore.org/claude-code-plugin-manifest.json"
}
```

**`userConfig` field** — allows plugin to expose configuration to users (shown in plugin settings UI):
```json
{
  "userConfig": {
    "default_spec_depth": {
      "type": "string",
      "title": "Default spec depth",
      "description": "Default stage depth for orchestrate conductor (standard/lite)",
      "required": false,
      "default": "standard"
    }
  }
}
```
Note: `sensitive: true` in `userConfig` has a hard ~2 KB keychain limit shared with OAuth tokens.

---

## 6. monitors.json — operational bots as background monitors

Monitors are classed **experimental** in the Claude Code standard (`experimental.monitors` in `plugin.json`). They start automatically when the plugin is enabled.

**Security warning:** Monitors survive plugin disable mid-session. Disabling a plugin does not stop already-running monitors until session end. Each monitor stdout line is delivered to Claude as a notification — a compromised monitor is a direct injection channel with no user confirmation.

**Complete schema:**
```json
[
  {
    "name": "workflow-state-watcher",
    "command": "${CLAUDE_PLUGIN_ROOT}/scripts/watch-workflow-state.sh",
    "description": "Workflow state changes across all active specs",
    "when": "always"
  },
  {
    "name": "verify-watcher",
    "command": "${CLAUDE_PLUGIN_ROOT}/scripts/watch-verify.sh",
    "description": "Verify gate status after file changes",
    "when": "on-skill-invoke:verify"
  }
]
```

`when` field: `"always"` (default) or `"on-skill-invoke:<skill-name>"` (lazy start — fires only after named skill first invoked in session).

**Operational bots that map naturally to monitors:**

| Bot | Current deployment | Natural monitor mapping |
|---|---|---|
| `docs-review-bot` | GitHub Actions scheduled | `on-skill-invoke:spec:review` |
| `plan-recon-bot` | GitHub Actions scheduled | `on-skill-invoke:orchestrate` |
| `review-bot` | GitHub Actions scheduled | `when: always` (ambient PR watch) |
| `dep-triage-bot` | GitHub Actions scheduled | `when: always` (ambient dep watch) |
| `actions-bump-bot` | GitHub Actions scheduled | `when: always` |

Caution: these bots currently run in a GitHub Actions context with access to `gh` CLI and secrets. A monitors.json context has different capabilities — validate feasibility before migrating.

---

## 7. What's worth refactoring

Ordered by impact / effort:

### R1 — Migrate hooks to `hooks/hooks.json` in the plugin package (high impact, low effort)

**Current:** Branch guard and memory reminder live in `.claude/settings.json` — project-local only.
**Fix:** Add `claude-plugin/specorator/hooks/hooks.json`. Extend `build:claude-plugin` to generate/copy it. Add validation to `check:claude-plugin`.
**Impact:** Adopters get enforcement hooks automatically on install.

### R2 — Generate `schema.json` from `manifest.md` frontmatter (high impact, medium effort)

**Current:** 12 `manifest.md` / `schema.json` pairs maintained manually — drift risk flagged in ADR-0036.
**Fix:** Build step generates `plugins/*/schema.json` from `manifest.md` YAML frontmatter. Eliminates a manual sync step and makes the MCP Server (issue [[316-feat-add-specorator-mcp-server-v1-capability-broker-for]]) input always fresh.
**Blocking:** Should land before MCP Server starts consuming `schema.json` in production.

### R3 — Add `disable-model-invocation: true` to all 13 conductor skills (medium impact, trivial effort)

**Current:** 0 of 37 skills declare this field. Conductor skills can false-positive on generic keywords.
**Fix:** One-line YAML frontmatter addition per conductor skill. Recovers ~1,300 chars of description budget per conductor.
**Skills to update:** discovery-sprint, orchestrate, sales-cycle, stock-taking, project-run, project-scaffolding, portfolio-track, roadmap-management, issue-breakdown, issue-draft, tackle-issue, project-review, quality-assurance.

### R4 — Fix 4 missing SKILL.md descriptions (medium impact, trivial effort)

**Current:** `new-adr`, `review-fix`, `verify`, `project-run` have no YAML `description` field — runtime cannot auto-trigger or scan them.
**Fix:** Add `description:` to frontmatter of each. See section 4 for recommended text.

### R5 — Add `settings.json` default agent to plugin package (low effort, clear adopter win)

**Current:** No default agent declared. Adopters get raw Claude Code on install.
**Fix:** Create `claude-plugin/specorator/settings.json` with `{"agent": "orchestrator"}`. Update build script to include it.

### R6 — Expose key scripts via `bin/` (medium impact, low effort)

**Current:** `doctor`, `verify`, `self-check`, `quality:metrics` are npm scripts — not accessible in Claude Code's Bash tool PATH without the plugin providing them.
**Fix:** Add `claude-plugin/specorator/bin/` with thin shell wrappers. Each script is one line delegating to the npm command. Update build script to copy.

### R7 — Add `$schema` and `userConfig` to `plugin.json` generation (low effort, hygiene)

**Current:** `plugin.json` has no `$schema` field (no IDE validation) and no `userConfig` (no user-configurable settings).
**Fix:** Add `$schema` to build script output. Evaluate whether `default_spec_depth` or similar user config makes sense for adopters.

### R8 — Extend `check:claude-plugin` to validate missing components (medium effort, high value)

**Current:** Validator doesn't check for `hooks/hooks.json`, `monitors/monitors.json`, `settings.json`, `$schema`, `category` in marketplace entry.
**Fix:** Add checks to `check:claude-plugin.ts` for each missing component. Add `claude plugin validate` as a CI step alongside the custom check.

### R9 — Replace `commands/` with `skills/` in plugin package (low effort, hygiene)

**Current:** Plugin package exposes a `commands/` directory — legacy format per official docs.
**Fix:** Audit which parts of the plugin surface `commands/`. The official docs state: "`commands/` is legacy; use `skills/` for new plugins."

---

## 8. Quick wins (no ADR needed)

- [ ] Add `$schema`, `homepage`, `keywords` to generated `plugin.json`
- [ ] Add `category: "development"` to `marketplace.json` plugin entry
- [ ] Add `disable-model-invocation: true` to 13 conductor skills (one-liner each)
- [ ] Add `description:` to `new-adr`, `review-fix`, `verify`, `project-run` SKILL.md files
- [ ] Add `claude plugin validate` to CI (alongside existing `check:claude-plugin`)
- [ ] Document the exit code 2 vs. 1 distinction in `docs/hooks.md` or CLAUDE.md (critical non-obvious behavior)
- [ ] Add a **plugin adoption guide** (`docs/plugin-adoption.md`) covering: standalone vs. plugin mode, namespace change (`/spec:start` → `/specorator:spec:start`), hook activation, install command

---

## 9. Decisions needed before actioning

| Decision | Options |
|---|---|
| Hook distribution | Migrate to `hooks/hooks.json` in plugin package (recommended) vs. keep settings-only with manual setup docs |
| Manifest source of truth | `manifest.md` → generate `schema.json` (recommended) vs. `schema.json` as source |
| Default agent | Ship `orchestrator` as default agent in `settings.json` (recommended) vs. no default |
| monitors.json | Expose operational bots as monitors (needs feasibility check for non-GitHub-Actions context) vs. keep bots CI-only |
| Marketplace submission | Submit to `anthropics/claude-plugins-official`? Requires stable `plugin.json` + README + security review |

---

## References

- [Create plugins — Claude Code Docs](https://code.claude.com/docs/en/plugins)
- [Plugins reference — Claude Code Docs](https://code.claude.com/docs/en/plugins-reference)
- [Hooks — Claude Code Docs](https://code.claude.com/docs/en/hooks)
- [Skills — Claude Code Docs](https://code.claude.com/docs/en/skills)
- [Plugin marketplaces — Claude Code Docs](https://code.claude.com/docs/en/plugin-marketplaces)
- [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official)
- [Skill listing budget mechanics](https://claudefa.st/blog/guide/mechanics/skill-listing-budget)
- [Hook security — Lasso Security](https://www.lasso.security/blog/the-hidden-backdoor-in-claude-coding-assistant)
- [Hook guardrails](https://paddo.dev/blog/claude-code-hooks-guardrails/)
- [Prompt injection in Claude Code](https://www.truefoundry.com/blog/claude-code-prompt-injection)
- [Claude plugin hub — monitors](https://www.claudepluginhub.com/monitors)
- Issue [[316-feat-add-specorator-mcp-server-v1-capability-broker-for]] — Specorator MCP Server v1
- ADR-0036 — Adopt plugin manifests as the Specorator capability contract
- ADR-0026 — Freeze v1 workflow track taxonomy
