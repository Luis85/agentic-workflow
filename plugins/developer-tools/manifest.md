---
name: developer-tools
version: 1.0.0
description: Developer utilities and scheduled operational bots — compression, commit messages, code review, token management, dependency triage, and documentation drift detection.
capabilities:
  - token-review
agents: []
skills:
  - .claude/skills/caveman
  - .claude/skills/caveman-commit
  - .claude/skills/caveman-help
  - .claude/skills/caveman-review
  - .claude/skills/github-project-setup
  - .claude/skills/grill
  - .claude/skills/review-fix
  - .claude/skills/token-budget-review
commands:
  - .claude/commands/token-review.md
bots:
  - agents/operational/actions-bump-bot
  - agents/operational/dep-triage-bot
  - agents/operational/docs-review-bot
  - agents/operational/issue-breakdown-bot
  - agents/operational/plan-recon-bot
  - agents/operational/review-bot
inputs:
  - workflow artifacts, code changes, or operational triggers (cron / GitHub event)
outputs:
  - Compressed communication output (caveman)
  - Commit messages (caveman-commit)
  - Review findings and isolated worktree plans (review-fix)
  - Token budget audit report (token-budget-review)
  - GitHub Projects setup (github-project-setup)
quality_gates:
  - Operational bots run via scheduled workflow — not triggered by spec stages
  - Bot PROMPT.md is the source of truth the scheduled run loads
mcp_tools:
  - name: run_dev_tool
    description: Invoke a named developer utility skill.
    inputSchema:
      type: object
      properties:
        tool:
          type: string
          enum:
            - caveman
            - caveman-commit
            - caveman-help
            - caveman-review
            - github-project-setup
            - grill
            - review-fix
            - token-budget-review
          description: The developer tool skill to invoke.
        args:
          type: string
          description: "Optional arguments to pass to the tool (e.g., intensity level for caveman, task-id for grill)."
      required:
        - tool
  - name: run_operational_bot
    description: Trigger a named operational bot routine.
    inputSchema:
      type: object
      properties:
        bot:
          type: string
          enum:
            - review-bot
            - docs-review-bot
            - plan-recon-bot
            - dep-triage-bot
            - actions-bump-bot
            - issue-breakdown-bot
          description: The operational bot to trigger.
      required:
        - bot
---

# developer-tools

The developer-tools plugin provides developer utilities and scheduled operational bots. These are standalone tools that span all workflow stages and are not tied to a specific track.

## Skills

| Skill | Purpose |
|---|---|
| `caveman` | Ultra-compressed communication mode (~75% token reduction) |
| `caveman-commit` | Compressed conventional commit message generator |
| `caveman-help` | Help for caveman mode commands |
| `caveman-review` | Compressed code review output |
| `github-project-setup` | Configure GitHub Projects board for a feature |
| `grill` | Interrogate a plan/design/requirement one question at a time |
| `review-fix` | Turn a review finding into an isolated worktree + plan |
| `token-budget-review` | Quarterly token budget audit + per-area cleanup plan |

## Operational bots

Scheduled routines under `agents/operational/`. Each bot has `PROMPT.md` + `README.md`; the prompt is the source of truth loaded by the scheduled run.

| Bot | Purpose |
|---|---|
| `review-bot` | Daily adversarial code review |
| `docs-review-bot` | Documentation drift detection |
| `plan-recon-bot` | Plan reconciliation and task drift detection |
| `dep-triage-bot` | Dependency update triage |
| `actions-bump-bot` | GitHub Actions version bumping |
| `issue-breakdown-bot` | Automated issue breakdown triggers |

## Token review command

`/token-review` runs the token budget audit and emits a per-area cleanup plan. Run quarterly or pre-release.
