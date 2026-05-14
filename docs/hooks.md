---
title: Hook packs
folder: docs
description: Opt-in advisory hook packs for worktree, branch, Markdown, secret, and handoff guardrails.
---

# Hook packs

Claude Code hooks let you run shell commands before or after tool use, at session start, or when the model stops. This document defines the Specorator hook pack contracts and shows how to enable them.

**All packs are opt-in and advisory by default.** Enabling a pack does not silently add irreversible or blocking behavior. See [Promotion to blocking](#promotion-to-blocking) if you want stricter enforcement.

## Philosophy

| Principle | Meaning |
|---|---|
| **Opt-in** | No pack is wired into `.claude/settings.json` by default — the default contributor path is unchanged. |
| **Advisory** | Scripts print a warning and exit 0. They never block an operation unless you explicitly promote them. |
| **Reversible** | Every pack documents how to disable or bypass it. |
| **Auditable** | Scripts live in `.claude/hooks/` and are readable. |

## Available packs

| Pack | Script | Event | Trigger |
|---|---|---|---|
| [Worktree guard](#pack-1--worktree-guard) | `worktree-guard.py` | `PreToolUse` | Edit / Write / MultiEdit outside a worktree |
| [Branch guard](#pack-2--branch-guard) | `branch-guard.py` | `PreToolUse` | `git commit` on `main` / `develop` |
| [Markdown guard](#pack-3--markdown-guard) | `markdown-guard.py` | `PostToolUse` | Edit / Write / MultiEdit a `.md` artifact file missing frontmatter |
| [Secret / risky guard](#pack-4--secret--risky-guard) | `secret-guard.py` | `PreToolUse` | Bash command with secret-like or destructive patterns |
| [Handoff context](#pack-5--handoff-context) | `handoff-context.sh` | `SessionStart` | Any session start |

---

## Pack 1 — Worktree guard

**Script:** `.claude/hooks/worktree-guard.py`
**Event:** `PreToolUse` (matcher: `Edit|Write|MultiEdit`)
**Behavior:** Advisory. Prints a warning when Claude edits a non-trivial file (under `src/`, `docs/`, `specs/`, `.claude/`, etc.) outside a `.worktrees/<slug>/` working directory.

### Scope

Fires only when:
1. `file_path` is not under `.worktrees/`.
2. `file_path` touches a non-trivial source directory.

Does **not** fire on: `README.md`, `inputs/`, top-level config files.

### Enable

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write|MultiEdit",
        "hooks": [{ "type": "command", "command": "python3 \"$CLAUDE_PROJECT_DIR/.claude/hooks/worktree-guard.py\"" }]
      }
    ]
  }
}
```

### Disable

Remove the entry or set `"command": "exit 0"`.

### False-positive remediation

Working directly on `main` or a feature root is valid during small one-off edits. If the warning fires on a legitimate edit, proceed — it is advisory. If it fires constantly, remove the entry from your local `settings.local.json`.

---

## Pack 2 — Branch guard

**Script:** `.claude/hooks/branch-guard.py`
**Event:** `PreToolUse` (matcher: `Bash`)
**Behavior:** Blocks `git commit` when the current branch is `main` or `develop`.

> A simpler inline version of this guard is already wired into `.claude/settings.json` by default. The script version is extractable for easier testing and customisation.

### Scope

Fires only when:
1. The Bash command includes `git commit`.
2. `git symbolic-ref --short HEAD` returns `main` or `develop`.

Does **not** fire on: topic branches, read-only git commands, merges.

### Enable (script version)

If you want the script form instead of the inline version in `settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [{ "type": "command", "command": "python3 \"$CLAUDE_PROJECT_DIR/.claude/hooks/branch-guard.py\"" }]
      }
    ]
  }
}
```

### Disable

Remove the entry from `settings.json` (inline version) or `settings.local.json` (script version). Topic branches are never affected.

### False-positive remediation

If you need to commit directly on `develop` (e.g. a release bump that must land without a PR), open a time-limited window by temporarily removing the entry from your local `settings.local.json`.

---

## Pack 3 — Markdown guard

**Script:** `.claude/hooks/markdown-guard.py`
**Event:** `PostToolUse` (matcher: `Edit|Write|MultiEdit`)
**Behavior:** Advisory. Prints a warning when an artifact `.md` file under `specs/`, `docs/adr/`, or `docs/glossary/` is written without YAML frontmatter.

### Scope

Fires only when:
1. `file_path` ends with `.md`.
2. `file_path` is under a known artifact directory.
3. Written content does not start with `---\n`.

Does **not** fire on: `README.md`, `AGENTS.md`, `CLAUDE.md`, docs outside artifact dirs.

### Enable

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write|MultiEdit",
        "hooks": [{ "type": "command", "command": "python3 \"$CLAUDE_PROJECT_DIR/.claude/hooks/markdown-guard.py\"" }]
      }
    ]
  }
}
```

### Disable

Remove the entry or restrict to a specific directory prefix by modifying `ARTIFACT_DIRS` in the script.

### False-positive remediation

Some `docs/` files legitimately have no frontmatter (e.g. top-level guides). Add the path prefix to the `ALLOWED_NO_FRONTMATTER` list in the script or simply ignore the advisory warning.

---

## Pack 4 — Secret / risky guard

**Script:** `.claude/hooks/secret-guard.py`
**Event:** `PreToolUse` (matcher: `Bash`)
**Behavior:** Advisory. Prints a warning when a Bash command contains patterns that look like hardcoded secrets, dangerous `rm -rf`, or `npm publish` without `--dry-run`.

### Scope

Checked patterns:

| Pattern | Label |
|---|---|
| `password=<value>` | hardcoded password |
| `secret=<value>` | hardcoded secret |
| `api_key=<value>` | hardcoded API key |
| `token=<long-value>` | hardcoded token |
| `AWS_SECRET` | AWS secret reference |
| `GH_TOKEN` / `GHE_TOKEN` | GitHub token reference |
| `NPM_TOKEN` | npm token reference |
| `rm -rf /` (outside `/tmp`) | destructive rm |
| `chmod 777` | overly permissive chmod |
| `npm publish` (without `--dry-run`) | npm publish |

### Enable

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [{ "type": "command", "command": "python3 \"$CLAUDE_PROJECT_DIR/.claude/hooks/secret-guard.py\"" }]
      }
    ]
  }
}
```

### Disable

Remove the entry, or add the label string to the `SUPPRESSED_LABELS` set at the top of the script to silence a specific false positive without affecting other checks.

### False-positive remediation

`NPM_TOKEN` references in CI scripts are expected. Add `"npm token reference"` to `SUPPRESSED_LABELS` in the script, or remove that entry from `RISKY_PATTERNS` entirely for your project. This suppresses only the npm-token detection; other checks still run.

---

## Pack 5 — Handoff context

**Script:** `.claude/hooks/handoff-context.sh`
**Event:** `SessionStart`
**Behavior:** Advisory. At session start, finds all `specs/*/workflow-state.md` files with `status: active` and prints feature name + current stage.

### Scope

Fires once per session. Only prints output when at least one active workflow state exists.

### Enable

```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "*",
        "hooks": [{ "type": "command", "command": "bash \"$CLAUDE_PROJECT_DIR/.claude/hooks/handoff-context.sh\"" }]
      }
    ]
  }
}
```

### Disable

Remove the entry from `settings.local.json`. The existing memory reminder hook in `settings.json` (SessionStart) is separate and unaffected.

### False-positive remediation

If active states accumulate and the output is noisy, archive completed specs (update their `status` to `complete` or `shipped`).

---

## How to enable packs

Packs are enabled by adding hook entries to:

- **`~/.claude/settings.json`** — your global settings (applies to all projects).
- **`.claude/settings.local.json`** (gitignored) — project-local override, not committed.

> **Do not modify `.claude/settings.json`** (the committed project settings) unless you are a maintainer explicitly wiring a pack for all contributors after an ADR. See [Promotion to blocking](#promotion-to-blocking).

A complete opt-in example for all packs is in `.claude/settings.example.json`.

---

## Promotion to blocking

A hook is "blocking" when its script exits with code `2` (Claude Code aborts the tool call only on exit code `2`; exit code `1` is non-blocking). Advisory scripts always exit `0`.

To promote a pack to blocking:

1. File an ADR documenting the rationale, scope, false-positive rate, and disable path.
2. Change `sys.exit(0)` to `sys.exit(2)` in the relevant script (or duplicate the script with a `-block` suffix).
3. Wire the blocking variant in `.claude/settings.json` (committed, applies to all contributors).
4. Communicate in `AGENTS.md` and `docs/branching.md`.

The **branch guard** (inline version in `settings.json`) is the only currently promoted pack — it blocks commits on `main`/`develop` for all contributors.

---

## Extending the packs

To add a new hook:

1. Create a script in `.claude/hooks/`.
2. Document it in this file following the template above: scope, enable JSON snippet, disable, false-positive remediation.
3. Add an entry to `tools/automation-registry.yml` with `kind: hook`.
4. If it should be default-on for all contributors, file an ADR first.

---

## References

- Claude Code hook configuration: `docs/steering/tech.md` (hook schema notes)
- Branching model assumed by the branch guard: `docs/branching.md`
- Worktree conventions assumed by the worktree guard: `docs/worktrees.md`
- Promotion path (ADR required): `docs/adr/`
- Spec: `specs/version-0-6-plan/spec.md` — SPEC-V06-004
- Settings example: `.claude/settings.example.json`
