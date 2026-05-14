---
name: issue-workflows
version: 1.0.0
description: Issue Breakdown and Issue Draft tracks — decompose features into draft PRs and maintain living PRD issue bodies.
capabilities:
  - issue:breakdown
  - issue:draft
agents:
  - .claude/agents/issue-breakdown.md
  - .claude/agents/issue-draft.md
skills:
  - .claude/skills/issue-breakdown
  - .claude/skills/issue-draft
  - .claude/skills/issue-pr-sync
commands:
  - .claude/commands/issue
inputs:
  - GitHub issue number and completed specs/<slug>/tasks.md (breakdown)
  - GitHub issue number and completed specs/<slug>/idea.md (draft)
outputs:
  - Draft PR body and branch (issue:draft)
  - Issue PRD sentinel block (issue:draft, updated by stages 2–6)
  - specs/<slug>/issue-breakdown-log.md (breakdown)
quality_gates:
  - issue:breakdown only runs after tasks.md is complete (Stage 6)
  - issue:draft only runs after idea.md is complete (Stage 1)
  - issue-pr-sync is non-fatal — sync failures do not block stage completion
mcp_tools:
  - name: run_issue_command
    description: Execute a named Issue Workflow command.
    inputSchema:
      $comment: feature_slug is optional — inferred from issue context when omitted
      type: object
      title: RunIssueCommandInput
      description: Input schema for Issue Workflow command invocation.
      properties:
        command:
          type: string
          enum:
            - breakdown
            - draft
          description: The issue workflow command to execute.
        issue_number:
          type: integer
          description: The GitHub issue number.
        feature_slug:
          type: string
          description: The feature slug (specs/<slug>/ directory name). Optional — inferred from the issue when omitted.
      additionalProperties: false
      required:
        - command
        - issue_number
---

# issue-workflows

The issue-workflows plugin provides two tracks that connect the Specorator workflow to GitHub Issues and pull requests.

## Issue Draft track (post-Stage 1)

`/issue:draft <issue-number>` opens an early draft PR seeded from `idea.md` and applies a PRD sentinel block to the parent issue body. Stages 2–6 invoke `issue-pr-sync` non-fatally to keep the draft PR body and issue sentinel updated with each stage's artifact.

## Issue Breakdown track (post-Stage 6)

`/issue:breakdown` decomposes a GitHub issue and completed `tasks.md` into vertical-slice draft PRs. Reads `specs/<slug>/`, edits the parent issue body, and opens draft PRs via `gh`. Does not modify code, requirements, or design artifacts.

## issue-pr-sync

`issue-pr-sync` is a shared skill invoked by stage conductors (Stages 2–6) and `/issue:breakdown` as a non-fatal last step. It has no slash command — it is invoked by other conductors only.
