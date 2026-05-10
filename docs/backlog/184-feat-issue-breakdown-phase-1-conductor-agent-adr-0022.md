---
number: 184
kind: pull-request
type: pull-request
type_locked: false
title: "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022"
aliases:
  - "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/184
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-05-02T10:51:29Z
updated_at: 2026-05-02T11:55:20Z
closed_at: 2026-05-02T11:55:18Z
comments_count: 11
events_count: 23
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-05-02T11:55:18Z
merge_commit_sha: a8c7b3e2fff6e67a39a67abc5c119780139ac01f
base_ref: main
head_ref: feat/issue-breakdown-phase-1
review_count: 12
review_comments_count: 14
commit_count: 21
changed_files: 19
additions: 642
deletions: 12
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

# feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022

Source: https://github.com/Luis85/agentic-workflow/pull/184

## Body

## Summary

Phase 1 of the issue-breakdown track (closes part of #183):

- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).
- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.
- PR-body and issue-section templates under `templates/`.
- Methodology doc `docs/issue-breakdown-track.md`.
- ADR-0022 — adopt issue-breakdown track.
- `.gitignore` entry for `.issue-breakdown-staging/`.
- Registry entry in `tools/automation-registry.yml` for the new skill.
- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.

Phase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.

## Notes for reviewers

- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.
- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.
- Token-budget tightening: the AGENTS.md \"Eleven workflow-conductor skills\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.
- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.

## Spec / design

- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md
- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md
- ADR: docs/adr/0022-add-issue-breakdown-track.md
- Tracking issue: #183 (PR #182 = spec + plan, already merged)

## Test plan

- [x] \`npm run verify\` green locally.
- [x] \`check:agents\`, \`check:commands\`, \`check:frontmatter\`, \`check:adr-index\`, \`check:links\`, \`check:token-budget\`, \`test:scripts\` (automation registry) all pass.
- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \`## Work packages\` section.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments

### Comment 4363643919

- Author: Luis85
- Created: 2026-05-02T11:01:09Z
- Updated: 2026-05-02T11:01:09Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363643919

@codex review

### Comment 4363655538

- Author: Luis85
- Created: 2026-05-02T11:07:56Z
- Updated: 2026-05-02T11:07:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363655538

@codex review

### Comment 4363662532

- Author: Luis85
- Created: 2026-05-02T11:13:07Z
- Updated: 2026-05-02T11:13:07Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363662532

@codex review

### Comment 4363670637

- Author: Luis85
- Created: 2026-05-02T11:18:43Z
- Updated: 2026-05-02T11:18:43Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363670637

**Loop cap reached — 3 author↔Codex round-trips complete; round 4 has 1 open P2 finding awaiting human direction.**

Per `feedback_pr_review_loop.md`, the soft cap of 3 rounds is now reached on this PR. Summary of the loop so far:

| Round | Head SHA | Codex findings | Resolution |
|---|---|---|---|
| 1 | `ee001f5` | P1 hard-coded `main` (`.claude/agents/issue-breakdown.md`); P2 `AGENTS.md` "Read-only" wording | Both fixed in `4e9bf98` (integration-branch detection + accurate writes summary) |
| 2 | `4e9bf98` | P1 parser regex rejected multi-emoji `🔨🪓` headings | Fixed in `bcbca6a` (broadened heading contract + spec aligned) |
| 3 | `bcbca6a` | P1 `/issue:breakdown` `allowed-tools` missing `Agent` | Fixed in `8252e87` |
| 4 | `8252e87` | **P2 — strip template frontmatter before writing GitHub bodies** ([thread](https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176546228)) | **Open** |

Round-4 finding is net-new (template hygiene class, not a regeneration of round-1/2/3). It's tractable in one edit (add a frontmatter-strip step to the agent's Step 6 render path), but I'm pausing autonomous fixing here per the soft-cap escalation contract.

Open question for the maintainer:

- **Continue** the loop (one more push to address the round-4 P2)?
- **Defer** the P2 to a follow-up PR (the templates currently have YAML frontmatter required by `check:frontmatter`, so the renderer must learn to strip it — a small, isolated change)?
- **Merge as-is** if the maintainer judges the P2 cosmetic enough to accept against the "ship Phase 1 then dogfood" plan?

CI green, `mergeStateStatus == CLEAN`, `mergeable == MERGEABLE`. Awaiting human direction.

### Comment 4363673550

- Author: Luis85
- Created: 2026-05-02T11:20:44Z
- Updated: 2026-05-02T11:20:44Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363673550

@codex review

### Comment 4363690961

- Author: Luis85
- Created: 2026-05-02T11:32:22Z
- Updated: 2026-05-02T11:32:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363690961

**Escalation — round 5 reached, multiple blocking signals; pausing autonomous loop.**

Three concurrent issues need maintainer triage. I am stopping autonomous fixes here per the soft-cap escalation contract.

### 1. CI `check:token-budget` deterministically fails (not a flake)

`Verify` on `dbfca99` failed with:

```
- always-loaded chain (CLAUDE.md + AGENTS.md + memory/constitution.md + .claude/memory/MEMORY.md) = 20562 bytes; cap 20480
```

Re-ran via `gh run rerun 25250745567 --failed` → **failed again with the identical 20562-byte total**. Locally on this branch (worktree at `dbfca99`):

```
$ wc -c CLAUDE.md AGENTS.md memory/constitution.md .claude/memory/MEMORY.md
 5211 CLAUDE.md
 8336 AGENTS.md
 3958 memory/constitution.md
 2961 .claude/memory/MEMORY.md
20466 total
$ npm run check:token-budget
check:token-budget: ok
```

Confirmed:

- Local files match HEAD blob bytes (`git cat-file -s` returns 5211 / 8336 / 3958 / 2961). No CRLF on any always-loaded file (Node `readFileSync(...).includes('\r\n')` = `false` for all four). `git ls-files --eol` reports `i/lf w/lf` for all four.
- Only file changed in `dbfca99` vs `8252e87` is `.claude/agents/issue-breakdown.md`, which is **not** in the always-loaded chain. CI was green on `8252e87`. The 96-byte CI-vs-local delta on `dbfca99` is therefore unexplained from the diff alone.

Possible causes worth investigating: a hidden file the script picks up that I cannot see locally, a `.gitattributes` interaction on Linux runners, `core.autocrlf` policy on the runner, or a build-time generation step that mutates one of the four files. The check script (`scripts/check-token-budget.ts`) is straightforward `fs.statSync().size` summed over a hard-coded list, so the discrepancy is on the bytes side, not the logic side.

### 2. Codex round-5 P1 — parser too strict for currently-complete features

[Thread](https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554287). The Step 5 parser requires `## Task list`, `## Parallelisable batches`, and the new emoji-block heading shape (`### T-<AREA>-NNN <emoji-block> — <short title>`), but every `tasks.md: complete` feature in this repo predates that template — verified against `specs/version-0-6-plan/tasks.md`:

```
### T-V06-001 - Decide steering profile location
### T-V06-002 - Fill Specorator product steering
…
```

No emoji, hyphen instead of em-dash, no `## Task list` heading. The parser hard-stops with `parse-error` against every existing feature. Phase 1 ships a conductor that cannot run on any current `/spec:tasks`-complete feature without first migrating each feature's `tasks.md` to the new template. This was not flagged as a known limitation in either the spec or the methodology doc.

Options for triage:
- **Migrate the existing tasks.md files** to the template's `## Task list` + `## Parallelisable batches` shape as part of Phase 1 (separate PRs).
- **Relax the parser** to accept either heading shape (legacy `### T-... - …` or new `### T-... <emoji> — …`) and synthesise a single trivial batch when `## Parallelisable batches` is absent.
- **Document as a Phase 1 limitation** and ship; first dogfood feature that uses the new template will be the first the conductor can act on.

### 3. Codex round-5 P1 — audit / workflow edits not persisted before cleanup

[Thread](https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554288). Step 9 + Step 10 append to `specs/<slug>/issue-breakdown-log.md` and `workflow-state.md`, then Step 11 deletes the staging dir and the agent exits. There is no `git add` + commit + push step for those edits.

Outcome: after a successful run, the working tree is dirty. The next `/issue:breakdown` invocation refuses at Step 1's `git status --porcelain` clean-tree gate. The audit trail also lives only in the operator's working tree until they remember to commit by hand. Neither the spec nor the methodology doc documents this required manual follow-up.

Triage option: add a Step 9.5 / 10.5 that stages and commits these two edits on the integration branch's local copy (or, more cleanly, on a tiny housekeeping branch the operator can fast-forward in). The `.claude/settings.json` deny rule on direct main pushes still applies, so the commit either rides a topic branch or is left for the operator to push as part of issue-breakdown bookkeeping.

### Loop summary

| Round | Head SHA | Findings | Status |
|---|---|---|---|
| 1 | `ee001f5` | P1 hard-coded `main`; P2 AGENTS.md "Read-only" | Fixed in `4e9bf98` |
| 2 | `4e9bf98` | P1 multi-emoji parser regex | Fixed in `bcbca6a` |
| 3 | `bcbca6a` | P1 `/issue:breakdown` allowed-tools missing `Agent` | Fixed in `8252e87` |
| 4 | `8252e87` | P2 strip template frontmatter | Fixed in `dbfca99` |
| 5 | `dbfca99` | **CI token-budget fail (deterministic, env-specific)**; **P1 parser too strict for legacy tasks.md**; **P1 audit edits not persisted** | **Open — escalating** |

The two new P1s in round 5 are net-new defect classes (template-coverage and persistence-ordering), not regenerations of rounds 1–4 — but they are substantive enough that I do not want to keep editing the conductor without your call on direction. Combined with the CI environment-specific failure that I cannot reproduce locally, the right move is to hand off.

Awaiting maintainer triage on:
- Which option to take for the parser-strictness P1.
- Whether to add the persistence step now or split to a follow-up PR.
- Where the 96-byte CI-vs-local discrepancy on the always-loaded chain is coming from.

Branch tip is `dbfca99`. PR link: https://github.com/Luis85/agentic-workflow/pull/184

### Comment 4363698481

- Author: Luis85
- Created: 2026-05-02T11:37:11Z
- Updated: 2026-05-02T11:37:11Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363698481

**CI byte-discrepancy resolved — merged `origin/main` into the branch (`a5979a6`) and trimmed the issue-breakdown row in `AGENTS.md` to fit the cap (`194eb11`).**

Root cause of the local-vs-CI 96-byte delta: GitHub Actions checks out `refs/pull/184/merge`, the simulated PR-head + base merge ref, so CI saw the merged state of `dbfca99` + `origin/main`. PR #175 (v06 steering profile) had landed on `main` in the meantime, adding a "Read these first" line referencing `docs/specorator-product/` to `AGENTS.md` — that plus my new opt-in tracks row in `CLAUDE.md` pushed the always-loaded chain to 20562 bytes. Pre-merge worktrees only saw 20466 bytes locally, which is why I couldn't reproduce.

After merge, my issue-breakdown row in `AGENTS.md` is trimmed to `Post-tasks. Issue → draft PRs. Appends log + hand-off.` and the parenthetical ADR-0022 link is dropped (the methodology doc already references it). Always-loaded chain is now 20480 bytes — exactly at the cap. `npm run verify` green locally on `194eb11`.

Still open from round 5 (no autonomous fix yet — soft cap reached, awaiting maintainer direction):

1. **P1 — parser too strict for legacy tasks.md** ([thread](https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554287)). Every currently `tasks.md: complete` feature uses the legacy `### T-AREA-NNN - title` shape (no emoji, hyphen) — the new parser hard-stops on all of them. Three options outlined in the previous escalation comment.
2. **P1 — audit / workflow edits not persisted before cleanup** ([thread](https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554288)). Step 9 + 10 leave the working tree dirty with no commit step, conflicting with Step 1's clean-tree gate on re-run.

Awaiting your call on whether to address both in this PR or split to follow-ups before merge.

### Comment 4363707697

- Author: Luis85
- Created: 2026-05-02T11:43:26Z
- Updated: 2026-05-02T11:43:26Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363707697

@codex review

### Comment 4363713340

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-02T11:47:04Z
- Updated: 2026-05-02T11:47:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363713340

Codex Review: Didn't find any major issues. :rocket:

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Comment 4363716927

- Author: Luis85
- Created: 2026-05-02T11:49:22Z
- Updated: 2026-05-02T11:49:22Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363716927

**Codex re-review on `49eed00` is overdue (~10 min since `@codex review` request).**

Status snapshot:

- Head SHA: `49eed00`.
- CI: all green (Verify, gitleaks, pr-title, typos, GitGuardian).
- `mergeStateStatus`: CLEAN. `mergeable`: MERGEABLE. `reviewDecision`: empty (no human review requested).
- Codex's most recent review is still on `dbfca99` from 11:26 UTC (round-5 findings — both addressed in `49eed00`).

`49eed00` closes both round-5 P1s with explicit reply threads on the existing comments (parser strictness + audit persistence). Loop history covers six rounds; every Codex finding through round 5 is either fixed in code or has a closing reply on the originating thread.

Suggested next step for the maintainer:
- Either trigger a fresh `@codex review` (sometimes the connector misses a request after rapid back-to-back rounds), or
- Merge based on CI + the round-5 fix coverage and your read of the diff.

Standing down on the autonomous loop here. Branch tip is `49eed00`, PR https://github.com/Luis85/agentic-workflow/pull/184.

### Comment 4363720694

- Author: chatgpt-codex-connector[bot]
- Created: 2026-05-02T11:51:52Z
- Updated: 2026-05-02T11:51:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363720694

Codex Review: Didn't find any major issues. More of your lovely PRs please.

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

## Issue Events

```json
[
  {
    "id": 25093370711,
    "node_id": "HRDE_lADOSNUxQM8AAAABBGUlgM8AAAAF165zVw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093370711",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "head_ref_deleted",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:55:20Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093370435,
    "node_id": "CE_lADOSNUxQM8AAAABBGUlgM8AAAAF165yQw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093370435",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "closed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:55:18Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093370428,
    "node_id": "ME_lADOSNUxQM8AAAABBGUlgM8AAAAF165yPA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093370428",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "merged",
    "commit_id": "a8c7b3e2fff6e67a39a67abc5c119780139ac01f",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a8c7b3e2fff6e67a39a67abc5c119780139ac01f",
    "created_at": "2026-05-02T11:55:18Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093343754,
    "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF164KCg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093343754",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:51:54Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093343742,
    "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF164J_g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093343742",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:51:54Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093305553,
    "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16100Q",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093305553",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:47:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093305540,
    "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF1610xA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093305540",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:47:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093273552,
    "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16z30A",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093273552",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:43:28Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093273534,
    "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF16z3vg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093273534",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:43:28Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093269008,
    "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16zmEA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093269008",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "referenced",
    "commit_id": "49eed00ab456fb364073757b62ddaa4c60378d52",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/49eed00ab456fb364073757b62ddaa4c60378d52",
    "created_at": "2026-05-02T11:43:05Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093210640,
    "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16wCEA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093210640",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "referenced",
    "commit_id": "194eb11b2e581101d6327a56a72267312bd89da2",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/194eb11b2e581101d6327a56a72267312bd89da2",
    "created_at": "2026-05-02T11:36:43Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093072291,
    "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16nlow",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093072291",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:20:46Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093072277,
    "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF16nllQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093072277",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:20:46Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093070717,
    "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16nffQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093070717",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "referenced",
    "commit_id": "dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f",
    "created_at": "2026-05-02T11:20:33Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093013401,
    "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16j_mQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093013401",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:13:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093013393,
    "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF16j_kQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093013393",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:13:08Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25093012023,
    "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16j6Nw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093012023",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "referenced",
    "commit_id": "8252e879607acd7ab8d87a474e9e467c956d696d",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8252e879607acd7ab8d87a474e9e467c956d696d",
    "created_at": "2026-05-02T11:12:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25092974492,
    "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16hnnA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092974492",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:07:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25092974485,
    "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF16hnlQ",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092974485",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:07:57Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25092973342,
    "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16hjHg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092973342",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "referenced",
    "commit_id": "bcbca6a8b02743e4ecd8b34d211d74bfe6e371be",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/bcbca6a8b02743e4ecd8b34d211d74bfe6e371be",
    "created_at": "2026-05-02T11:07:47Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25092924934,
    "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16emBg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092924934",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "subscribed",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:01:11Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25092924923,
    "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF16el-w",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092924923",
    "actor": {
      "login": "codex",
      "id": 267193182,
      "node_id": "U_kgDOD-0LXg",
      "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/codex",
      "html_url": "https://github.com/codex",
      "followers_url": "https://api.github.com/users/codex/followers",
      "following_url": "https://api.github.com/users/codex/following{/other_user}",
      "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
      "organizations_url": "https://api.github.com/users/codex/orgs",
      "repos_url": "https://api.github.com/users/codex/repos",
      "events_url": "https://api.github.com/users/codex/events{/privacy}",
      "received_events_url": "https://api.github.com/users/codex/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "mentioned",
    "commit_id": null,
    "commit_url": null,
    "created_at": "2026-05-02T11:01:11Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 25092922214,
    "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16ebZg",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092922214",
    "actor": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "event": "referenced",
    "commit_id": "4e9bf984fbeeea8c376dfe8e49b10882ad442f32",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4e9bf984fbeeea8c376dfe8e49b10882ad442f32",
    "created_at": "2026-05-02T11:00:51Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
      "id": 4368704896,
      "node_id": "PR_kwDOSNUxQM7XoU5N",
      "number": 184,
      "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "labels": [],
      "state": "closed",
      "locked": false,
      "assignees": [],
      "milestone": null,
      "comments": 11,
      "created_at": "2026-05-02T10:51:29Z",
      "updated_at": "2026-05-02T11:55:20Z",
      "closed_at": "2026-05-02T11:55:18Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
        "merged_at": "2026-05-02T11:55:18Z"
      },
      "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
        "total_count": 1,
        "+1": 1,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4214853267

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: ee001f5fa79d86aa4fab570ad730862f1d0b24b6
- Submitted: 2026-05-02T10:54:45Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214853267


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `ee001f5fa7`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4214858319

- Author: Luis85
- State: COMMENTED
- Commit: 4e9bf984fbeeea8c376dfe8e49b10882ad442f32
- Submitted: 2026-05-02T11:00:58Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214858319

_No body._

### Review 4214858369

- Author: Luis85
- State: COMMENTED
- Commit: 4e9bf984fbeeea8c376dfe8e49b10882ad442f32
- Submitted: 2026-05-02T11:01:02Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214858369

_No body._

### Review 4214861985

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 4e9bf984fbeeea8c376dfe8e49b10882ad442f32
- Submitted: 2026-05-02T11:03:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214861985


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `4e9bf984fb`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4214864556

- Author: Luis85
- State: COMMENTED
- Commit: bcbca6a8b02743e4ecd8b34d211d74bfe6e371be
- Submitted: 2026-05-02T11:07:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214864556

_No body._

### Review 4214866517

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: bcbca6a8b02743e4ecd8b34d211d74bfe6e371be
- Submitted: 2026-05-02T11:11:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214866517


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `bcbca6a8b0`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4214867900

- Author: Luis85
- State: COMMENTED
- Commit: 8252e879607acd7ab8d87a474e9e467c956d696d
- Submitted: 2026-05-02T11:13:05Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214867900

_No body._

### Review 4214870903

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: 8252e879607acd7ab8d87a474e9e467c956d696d
- Submitted: 2026-05-02T11:17:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214870903


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `8252e87960`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4214873287

- Author: Luis85
- State: COMMENTED
- Commit: dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f
- Submitted: 2026-05-02T11:20:42Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214873287

_No body._

### Review 4214876719

- Author: chatgpt-codex-connector[bot]
- State: COMMENTED
- Commit: dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f
- Submitted: 2026-05-02T11:26:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214876719


### 💡 Codex Review

Here are some automated review suggestions for this pull request.

**Reviewed commit:** `dbfca99fc2`
    

<details> <summary>ℹ️ About Codex in GitHub</summary>
<br/>

[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you
- Open a pull request for review
- Mark a draft as ready
- Comment "@codex review".

If Codex has suggestions, it will comment; otherwise it will react with 👍.




Codex can also answer questions or update the PR. Try commenting "@codex address that feedback".
            
</details>

### Review 4214896908

- Author: Luis85
- State: COMMENTED
- Commit: 49eed00ab456fb364073757b62ddaa4c60378d52
- Submitted: 2026-05-02T11:43:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214896908

_No body._

### Review 4214896982

- Author: Luis85
- State: COMMENTED
- Commit: 49eed00ab456fb364073757b62ddaa4c60378d52
- Submitted: 2026-05-02T11:43:24Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214896982

_No body._

## Review Comments

### Review Comment 3176526699

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/issue-breakdown.md
- Line: 83
- Commit: ee001f5fa79d86aa4fab570ad730862f1d0b24b6
- Created: 2026-05-02T10:54:45Z
- Updated: 2026-05-02T10:54:45Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176526699

```diff
@@ -0,0 +1,140 @@
+---
+name: issue-breakdown
+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-breakdown** agent.
+
+## Scope
+
+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.
+2. `docs/issue-breakdown-track.md` — methodology doc.
+3. `templates/tasks-template.md` — the layout you parse.
+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.
+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.
+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed.
+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != "OPEN"`.
+- `git status --porcelain` — refuse if working tree is dirty.
+
+### Step 2 — Resolve spec lineage
+
+Try in order:
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface "run `/spec:tasks` first" and exit.
+
+### Step 4 — Idempotency check
+
+```bash
+gh pr list --search "in:body issue-breakdown-slice issue-<n>" --state all --json number,headRefName,title,body
+```
+
+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).
+
+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search "Refs #<n>" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.
+
+### Step 5 — Parse tasks.md
+
+Parse `specs/<slug>/tasks.md` per the spec's "Slicing input" section:
+
+- Required headings: `## Parallelisable batches`, `## Task list`.
+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).
+- Per-task heading: `### T-<AREA>-NNN <emoji> — <short title>`.
+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.
+- `🪓 may-slice` tasks override the batch grouping — split into their own slice using the `**Slice plan:**` line.
+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).
+
+Refuse if any required anchor is missing. Surface the offending heading.
+
+### Step 6 — Render PR body and issue section
+
+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.
+
+The PR body file is the template at `templates/issue-breakdown-pr-body-template.md` with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md`.
+
+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place; if absent, appending the template at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.
+
+### Step 7 — Per-slice loop (sequential)
+
+For each slice in document order:
+
+1. Compute branch name `feat/<slug>-slice-<NN>-<short>` (truncate `<short>` so total ≤ 60 chars).
+2. `git switch -c <branch> main`. If branch exists remotely, append `-NN` numeric suffix and retry.
+3. `git commit --allow-empty -m "chore(<area>): scaffold <T-<AREA>-NNN> slice"`.
+4. `git push -u origin <branch>`.
+5. `gh pr create --draft --base main --head <branch> --title "feat(<area>): <goal> (slice <NN>/<N>)" --body-file .issue-breakdown-staging/slice-<NN>.md`.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Base slice branches and PRs on integration branch**

This workflow hard-codes `main` for both branch creation and PR base, but this repo explicitly supports Shape B where topic branches are cut from `develop` and PRs land into `develop` (`docs/branching.md`). In Shape B projects, `/issue:breakdown` will generate slice branches from the wrong branch and open draft PRs against the release branch, forcing manual rework or recreation of every generated PR.

Useful? React with 👍 / 👎.

### Review Comment 3176526700

- Author: chatgpt-codex-connector[bot]
- Path: AGENTS.md
- Line: 57
- Commit: ee001f5fa79d86aa4fab570ad730862f1d0b24b6
- Created: 2026-05-02T10:54:45Z
- Updated: 2026-05-02T10:54:45Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176526700

```diff
@@ -54,9 +54,10 @@ Repo = **template for spec-driven, agentic software development**. Defines workf
 | **Portfolio** *(opt-in)* | `.claude/agents/portfolio-manager.md` | P5 Express X/Y/Z cycles. Reads `specs/*/workflow-state.md`; never modifies spec artifacts. | [`docs/portfolio-track.md`](docs/portfolio-track.md) ([ADR-0009](docs/adr/0009-add-portfolio-manager-role.md)) |
 | **Project scaffolder** *(opt-in)* | `.claude/agents/project-scaffolder.md` | Source-led onboarding from collected docs/folders. State lives `scaffolding/<slug>/`. | [`docs/project-scaffolding-track.md`](docs/project-scaffolding-track.md) ([ADR-0011](docs/adr/0011-add-project-scaffolding-track.md)) |
 | **Quality assurance** *(opt-in)* | `.claude/skills/quality-assurance/SKILL.md` | ISO 9001-aligned readiness review. State lives `quality/<slug>/`. | [`docs/quality-assurance-track.md`](docs/quality-assurance-track.md) |
+| **Issue-breakdown** *(opt-in)* | `.claude/agents/issue-breakdown.md` | Post-/spec:tasks. Decompose GitHub issue into draft PRs from `tasks.md`. Read-only on `specs/`. | [`docs/issue-breakdown-track.md`](docs/issue-breakdown-track.md) ([ADR-0022](docs/adr/0022-add-issue-breakdown-track.md)) |
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct issue-breakdown write scope in AGENTS table**

This entry says issue-breakdown is "Read-only on `specs/`", but the same track definition requires writing `specs/<slug>/issue-breakdown-log.md` and appending `workflow-state.md` hand-off notes. Because `AGENTS.md` is the primary cross-tool contract, this contradiction can cause operators/agents to block required writes and leave issue-breakdown runs incomplete.

Useful? React with 👍 / 👎.

### Review Comment 3176532108

- Author: Luis85
- Path: .claude/agents/issue-breakdown.md
- Line: 83
- Commit: ee001f5fa79d86aa4fab570ad730862f1d0b24b6
- Created: 2026-05-02T11:00:58Z
- Updated: 2026-05-02T11:00:59Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176532108

```diff
@@ -0,0 +1,140 @@
+---
+name: issue-breakdown
+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-breakdown** agent.
+
+## Scope
+
+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.
+2. `docs/issue-breakdown-track.md` — methodology doc.
+3. `templates/tasks-template.md` — the layout you parse.
+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.
+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.
+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed.
+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != "OPEN"`.
+- `git status --porcelain` — refuse if working tree is dirty.
+
+### Step 2 — Resolve spec lineage
+
+Try in order:
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface "run `/spec:tasks` first" and exit.
+
+### Step 4 — Idempotency check
+
+```bash
+gh pr list --search "in:body issue-breakdown-slice issue-<n>" --state all --json number,headRefName,title,body
+```
+
+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).
+
+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search "Refs #<n>" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.
+
+### Step 5 — Parse tasks.md
+
+Parse `specs/<slug>/tasks.md` per the spec's "Slicing input" section:
+
+- Required headings: `## Parallelisable batches`, `## Task list`.
+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).
+- Per-task heading: `### T-<AREA>-NNN <emoji> — <short title>`.
+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.
+- `🪓 may-slice` tasks override the batch grouping — split into their own slice using the `**Slice plan:**` line.
+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).
+
+Refuse if any required anchor is missing. Surface the offending heading.
+
+### Step 6 — Render PR body and issue section
+
+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.
+
+The PR body file is the template at `templates/issue-breakdown-pr-body-template.md` with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md`.
+
+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place; if absent, appending the template at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.
+
+### Step 7 — Per-slice loop (sequential)
+
+For each slice in document order:
+
+1. Compute branch name `feat/<slug>-slice-<NN>-<short>` (truncate `<short>` so total ≤ 60 chars).
+2. `git switch -c <branch> main`. If branch exists remotely, append `-NN` numeric suffix and retry.
+3. `git commit --allow-empty -m "chore(<area>): scaffold <T-<AREA>-NNN> slice"`.
+4. `git push -u origin <branch>`.
+5. `gh pr create --draft --base main --head <branch> --title "feat(<area>): <goal> (slice <NN>/<N>)" --body-file .issue-breakdown-staging/slice-<NN>.md`.
```

Addressed in 4e9bf98.

The agent now resolves `<integration-branch>` once in Step 1 via `git symbolic-ref --short refs/remotes/origin/HEAD` (fall back to `develop` if `origin/develop` exists, then `main`) and uses that value for `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>`. Shape-B adopters now get slices cut from and targeted at `develop` automatically.

Surface: the conductor's Step 6 slice-confirm prompt now shows the resolved branch so the user can spot a Shape mismatch before any PR is opened. `docs/issue-breakdown-track.md` reworded the "no direct writes" constraint to reference the integration branch generally.

### Review Comment 3176532143

- Author: Luis85
- Path: AGENTS.md
- Line: 57
- Commit: ee001f5fa79d86aa4fab570ad730862f1d0b24b6
- Created: 2026-05-02T11:01:02Z
- Updated: 2026-05-02T11:01:02Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176532143

```diff
@@ -54,9 +54,10 @@ Repo = **template for spec-driven, agentic software development**. Defines workf
 | **Portfolio** *(opt-in)* | `.claude/agents/portfolio-manager.md` | P5 Express X/Y/Z cycles. Reads `specs/*/workflow-state.md`; never modifies spec artifacts. | [`docs/portfolio-track.md`](docs/portfolio-track.md) ([ADR-0009](docs/adr/0009-add-portfolio-manager-role.md)) |
 | **Project scaffolder** *(opt-in)* | `.claude/agents/project-scaffolder.md` | Source-led onboarding from collected docs/folders. State lives `scaffolding/<slug>/`. | [`docs/project-scaffolding-track.md`](docs/project-scaffolding-track.md) ([ADR-0011](docs/adr/0011-add-project-scaffolding-track.md)) |
 | **Quality assurance** *(opt-in)* | `.claude/skills/quality-assurance/SKILL.md` | ISO 9001-aligned readiness review. State lives `quality/<slug>/`. | [`docs/quality-assurance-track.md`](docs/quality-assurance-track.md) |
+| **Issue-breakdown** *(opt-in)* | `.claude/agents/issue-breakdown.md` | Post-/spec:tasks. Decompose GitHub issue into draft PRs from `tasks.md`. Read-only on `specs/`. | [`docs/issue-breakdown-track.md`](docs/issue-breakdown-track.md) ([ADR-0022](docs/adr/0022-add-issue-breakdown-track.md)) |
```

Addressed in 4e9bf98.

The `AGENTS.md` row now reads `Post-/spec:tasks. Issue → draft PRs from tasks.md. Writes own log + hand-off line.` — accurately naming the writes (`specs/<slug>/issue-breakdown-log.md` + the dated `## Hand-off notes` line in `workflow-state.md`) instead of the misleading "Read-only on `specs/`". Wording trimmed to keep the always-loaded chain under the 20480-byte token-budget cap.

### Review Comment 3176534830

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/issue-breakdown.md
- Line: 66
- Commit: 4e9bf984fbeeea8c376dfe8e49b10882ad442f32
- Created: 2026-05-02T11:03:52Z
- Updated: 2026-05-02T11:03:52Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176534830

```diff
@@ -0,0 +1,146 @@
+---
+name: issue-breakdown
+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-breakdown** agent.
+
+## Scope
+
+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.
+2. `docs/issue-breakdown-track.md` — methodology doc.
+3. `templates/tasks-template.md` — the layout you parse.
+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.
+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.
+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed.
+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != "OPEN"`.
+- `git status --porcelain` — refuse if working tree is dirty.
+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.
+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.
+  3. Otherwise fall back to `main`.
+
+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.
+
+### Step 2 — Resolve spec lineage
+
+Try in order:
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface "run `/spec:tasks` first" and exit.
+
+### Step 4 — Idempotency check
+
+```bash
+gh pr list --search "in:body issue-breakdown-slice issue-<n>" --state all --json number,headRefName,title,body
+```
+
+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).
+
+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search "Refs #<n>" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.
+
+### Step 5 — Parse tasks.md
+
+Parse `specs/<slug>/tasks.md` per the spec's "Slicing input" section:
+
+- Required headings: `## Parallelisable batches`, `## Task list`.
+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).
+- Per-task heading: `### T-<AREA>-NNN <emoji> — <short title>`.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Accept dual-emoji task headings in slice parser contract**

The parser contract here defines task headings as exactly one emoji (`### T-<AREA>-NNN <emoji> — <short title>`), but the canonical `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji for may-slice tasks. That means valid headings such as a task-type marker plus `🪓` can fail this parser contract and raise `parse-error`, blocking `/issue:breakdown` on the very tasks this track is designed to split. Please broaden the heading format to allow combined emoji markers while still detecting the may-slice flag.

Useful? React with 👍 / 👎.

### Review Comment 3176538260

- Author: Luis85
- Path: .claude/agents/issue-breakdown.md
- Line: 66
- Commit: 4e9bf984fbeeea8c376dfe8e49b10882ad442f32
- Created: 2026-05-02T11:07:54Z
- Updated: 2026-05-02T11:07:54Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176538260

```diff
@@ -0,0 +1,146 @@
+---
+name: issue-breakdown
+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-breakdown** agent.
+
+## Scope
+
+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.
+2. `docs/issue-breakdown-track.md` — methodology doc.
+3. `templates/tasks-template.md` — the layout you parse.
+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.
+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.
+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed.
+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != "OPEN"`.
+- `git status --porcelain` — refuse if working tree is dirty.
+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.
+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.
+  3. Otherwise fall back to `main`.
+
+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.
+
+### Step 2 — Resolve spec lineage
+
+Try in order:
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface "run `/spec:tasks` first" and exit.
+
+### Step 4 — Idempotency check
+
+```bash
+gh pr list --search "in:body issue-breakdown-slice issue-<n>" --state all --json number,headRefName,title,body
+```
+
+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).
+
+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search "Refs #<n>" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.
+
+### Step 5 — Parse tasks.md
+
+Parse `specs/<slug>/tasks.md` per the spec's "Slicing input" section:
+
+- Required headings: `## Parallelisable batches`, `## Task list`.
+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).
+- Per-task heading: `### T-<AREA>-NNN <emoji> — <short title>`.
```

Addressed in bcbca6a.

Confirmed against `templates/tasks-template.md` lines 21 + 30 — `🪓` is required *in addition to* the task-type emoji on may-slice tasks, so the canonical heading is e.g. `### T-AUTH-014 🔨🪓 — Password reset`.

Parser contract in `.claude/agents/issue-breakdown.md` Step 5 now accepts an `<emoji-block>` of one or more legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) in any order, with or without separating spaces. Regex updated to `^### (T-[A-Z0-9]+-\d{3})\s+([🧪🔨📐📚🚀🪓\s]+?)\s+— (.+)$`; the may-slice flag fires when `🪓` appears anywhere in the captured block. The same broadening landed in the design spec's "Slicing input" table so spec and agent agree.

### Review Comment 3176540811

- Author: chatgpt-codex-connector[bot]
- Path: .claude/commands/issue/breakdown.md
- Line: 4
- Commit: bcbca6a8b02743e4ecd8b34d211d74bfe6e371be
- Created: 2026-05-02T11:11:01Z
- Updated: 2026-05-02T11:11:01Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176540811

```diff
@@ -0,0 +1,19 @@
+---
+description: Decompose a GitHub issue into independent draft PRs from tasks.md. Runs the issue-breakdown conductor.
+argument-hint: <issue-number>
+allowed-tools: [Read, Edit, Write, Bash, Grep, Glob]
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Add Agent tool to /issue:breakdown command**

The command frontmatter omits `Agent` from `allowed-tools`, but this command is explicitly an entry point for the `issue-breakdown` conductor, and that conductor requires dispatching the `issue-breakdown` specialist subagent in Step 2 of `.claude/skills/issue-breakdown/SKILL.md`. In environments that enforce `allowed-tools`, `/issue:breakdown` cannot perform its core workflow (or will be forced to violate the documented conductor/subagent boundary), so the track is effectively broken for normal use.

Useful? React with 👍 / 👎.

### Review Comment 3176542676

- Author: Luis85
- Path: .claude/commands/issue/breakdown.md
- Line: 4
- Commit: bcbca6a8b02743e4ecd8b34d211d74bfe6e371be
- Created: 2026-05-02T11:13:05Z
- Updated: 2026-05-02T11:13:05Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176542676

```diff
@@ -0,0 +1,19 @@
+---
+description: Decompose a GitHub issue into independent draft PRs from tasks.md. Runs the issue-breakdown conductor.
+argument-hint: <issue-number>
+allowed-tools: [Read, Edit, Write, Bash, Grep, Glob]
```

Addressed in 8252e87.

`/issue:breakdown` is the entry point for the `issue-breakdown` conductor (`.claude/skills/issue-breakdown/SKILL.md`), which dispatches the `issue-breakdown` specialist subagent in Step 2. `allowed-tools` is now `[Agent, Read, Edit, Write, Bash, Grep, Glob]`, in line with every sibling conductor-dispatch command in the repo (verified against `spec/idea`, `spec/design`, `spec/tasks`, `spec/specify`, `spec/review`, `spec/test`, `spec/implement`, `spec/release`, `spec/retro`, all four `discovery/*` flows, all four `sales/*` dispatch commands, all four `portfolio/*` cycles, and all four `roadmap/*` commands).

### Review Comment 3176546228

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/issue-breakdown.md
- Line: 79
- Commit: 8252e879607acd7ab8d87a474e9e467c956d696d
- Created: 2026-05-02T11:17:04Z
- Updated: 2026-05-02T11:17:04Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176546228

```diff
@@ -0,0 +1,146 @@
+---
+name: issue-breakdown
+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-breakdown** agent.
+
+## Scope
+
+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.
+2. `docs/issue-breakdown-track.md` — methodology doc.
+3. `templates/tasks-template.md` — the layout you parse.
+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.
+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.
+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed.
+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != "OPEN"`.
+- `git status --porcelain` — refuse if working tree is dirty.
+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.
+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.
+  3. Otherwise fall back to `main`.
+
+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.
+
+### Step 2 — Resolve spec lineage
+
+Try in order:
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface "run `/spec:tasks` first" and exit.
+
+### Step 4 — Idempotency check
+
+```bash
+gh pr list --search "in:body issue-breakdown-slice issue-<n>" --state all --json number,headRefName,title,body
+```
+
+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).
+
+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search "Refs #<n>" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.
+
+### Step 5 — Parse tasks.md
+
+Parse `specs/<slug>/tasks.md` per the spec's "Slicing input" section:
+
+- Required headings: `## Parallelisable batches`, `## Task list`.
+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).
+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\d{3})\s+([🧪🔨📐📚🚀🪓\s]+?)\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.
+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.
+- `🪓 may-slice` flag is present when the captured `<emoji-block>` contains `🪓` (anywhere in the run); such tasks override the batch grouping and split into their own slice using the `**Slice plan:**` line. Tasks without `🪓` are batched per `## Parallelisable batches`.
+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).
+
+Refuse if any required anchor is missing. Surface the offending heading.
+
+### Step 6 — Render PR body and issue section
+
+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.
+
+The PR body file is the template at `templates/issue-breakdown-pr-body-template.md` with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md`.
+
+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place; if absent, appending the template at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.
```

**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Strip template frontmatter before writing GitHub bodies**

Step 6 says to use `templates/issue-breakdown-pr-body-template.md` and append the issue-section template directly, but both templates now start with YAML frontmatter (`--- ... ---`). If those files are consumed verbatim, every generated draft PR body and parent issue update will include raw metadata blocks, which is user-visible noise and can interfere with deterministic sentinel updates across reruns. The renderer should remove template frontmatter (or extract only the Markdown body) before writing `.issue-breakdown-staging/*.md`.

Useful? React with 👍 / 👎.

### Review Comment 3176549537

- Author: Luis85
- Path: .claude/agents/issue-breakdown.md
- Line: 79
- Commit: 8252e879607acd7ab8d87a474e9e467c956d696d
- Created: 2026-05-02T11:20:42Z
- Updated: 2026-05-02T11:20:42Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176549537

```diff
@@ -0,0 +1,146 @@
+---
+name: issue-breakdown
+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-breakdown** agent.
+
+## Scope
+
+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.
+2. `docs/issue-breakdown-track.md` — methodology doc.
+3. `templates/tasks-template.md` — the layout you parse.
+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.
+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.
+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed.
+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != "OPEN"`.
+- `git status --porcelain` — refuse if working tree is dirty.
+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.
+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.
+  3. Otherwise fall back to `main`.
+
+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.
+
+### Step 2 — Resolve spec lineage
+
+Try in order:
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface "run `/spec:tasks` first" and exit.
+
+### Step 4 — Idempotency check
+
+```bash
+gh pr list --search "in:body issue-breakdown-slice issue-<n>" --state all --json number,headRefName,title,body
+```
+
+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).
+
+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search "Refs #<n>" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.
+
+### Step 5 — Parse tasks.md
+
+Parse `specs/<slug>/tasks.md` per the spec's "Slicing input" section:
+
+- Required headings: `## Parallelisable batches`, `## Task list`.
+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).
+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\d{3})\s+([🧪🔨📐📚🚀🪓\s]+?)\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.
+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.
+- `🪓 may-slice` flag is present when the captured `<emoji-block>` contains `🪓` (anywhere in the run); such tasks override the batch grouping and split into their own slice using the `**Slice plan:**` line. Tasks without `🪓` are batched per `## Parallelisable batches`.
+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).
+
+Refuse if any required anchor is missing. Surface the offending heading.
+
+### Step 6 — Render PR body and issue section
+
+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.
+
+The PR body file is the template at `templates/issue-breakdown-pr-body-template.md` with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md`.
+
+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place; if absent, appending the template at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.
```

Addressed in dbfca99 (continuing past the soft cap on maintainer instruction).

`.claude/agents/issue-breakdown.md` Step 6 now requires the renderer to strip the leading `---\n…\n---\n` frontmatter block from `templates/issue-breakdown-pr-body-template.md` and `templates/issue-breakdown-issue-section.md` before any placeholder substitution. Reasoning included in the agent comment: leaking the metadata block both pollutes user-visible content *and* shifts byte offsets that the `<!-- BEGIN issue-breakdown:<slug> --> … <!-- END issue-breakdown:<slug> -->` sentinel matcher relies on for deterministic re-runs. The `.github/PULL_REQUEST_TEMPLATE.md` concatenation step is unaffected (that file carries no frontmatter).

### Review Comment 3176554287

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/issue-breakdown.md
- Line: 66
- Commit: 194eb11b2e581101d6327a56a72267312bd89da2
- Created: 2026-05-02T11:26:12Z
- Updated: 2026-05-02T11:26:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554287

```diff
@@ -0,0 +1,148 @@
+---
+name: issue-breakdown
+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-breakdown** agent.
+
+## Scope
+
+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.
+2. `docs/issue-breakdown-track.md` — methodology doc.
+3. `templates/tasks-template.md` — the layout you parse.
+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.
+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.
+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed.
+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != "OPEN"`.
+- `git status --porcelain` — refuse if working tree is dirty.
+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.
+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.
+  3. Otherwise fall back to `main`.
+
+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.
+
+### Step 2 — Resolve spec lineage
+
+Try in order:
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface "run `/spec:tasks` first" and exit.
+
+### Step 4 — Idempotency check
+
+```bash
+gh pr list --search "in:body issue-breakdown-slice issue-<n>" --state all --json number,headRefName,title,body
+```
+
+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).
+
+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search "Refs #<n>" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.
+
+### Step 5 — Parse tasks.md
+
+Parse `specs/<slug>/tasks.md` per the spec's "Slicing input" section:
+
+- Required headings: `## Parallelisable batches`, `## Task list`.
+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).
+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\d{3})\s+([🧪🔨📐📚🚀🪓\s]+?)\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Relax tasks.md parser to support existing completed features**

The parser contract here requires `## Task list`, `## Parallelisable batches`, and emoji-formatted task headings, but every currently `tasks.md: complete` feature in this repo uses the legacy format (for example `specs/version-0-6-plan/tasks.md` has `### T-V06-001 - ...` and no `## Task list` heading). In practice, `/issue:breakdown` will immediately return `parse-error` for existing post-`/spec:tasks` issues, so the new track cannot operate on the repository’s current completed features without rerunning and rewriting tasks artifacts first.

Useful? React with 👍 / 👎.

### Review Comment 3176554288

- Author: chatgpt-codex-connector[bot]
- Path: .claude/agents/issue-breakdown.md
- Line: 128
- Commit: 194eb11b2e581101d6327a56a72267312bd89da2
- Created: 2026-05-02T11:26:12Z
- Updated: 2026-05-02T11:26:12Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554288

```diff
@@ -0,0 +1,148 @@
+---
+name: issue-breakdown
+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-breakdown** agent.
+
+## Scope
+
+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.
+2. `docs/issue-breakdown-track.md` — methodology doc.
+3. `templates/tasks-template.md` — the layout you parse.
+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.
+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.
+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed.
+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != "OPEN"`.
+- `git status --porcelain` — refuse if working tree is dirty.
+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.
+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.
+  3. Otherwise fall back to `main`.
+
+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.
+
+### Step 2 — Resolve spec lineage
+
+Try in order:
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface "run `/spec:tasks` first" and exit.
+
+### Step 4 — Idempotency check
+
+```bash
+gh pr list --search "in:body issue-breakdown-slice issue-<n>" --state all --json number,headRefName,title,body
+```
+
+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).
+
+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search "Refs #<n>" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.
+
+### Step 5 — Parse tasks.md
+
+Parse `specs/<slug>/tasks.md` per the spec's "Slicing input" section:
+
+- Required headings: `## Parallelisable batches`, `## Task list`.
+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).
+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\d{3})\s+([🧪🔨📐📚🚀🪓\s]+?)\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.
+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.
+- `🪓 may-slice` flag is present when the captured `<emoji-block>` contains `🪓` (anywhere in the run); such tasks override the batch grouping and split into their own slice using the `**Slice plan:**` line. Tasks without `🪓` are batched per `## Parallelisable batches`.
+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).
+
+Refuse if any required anchor is missing. Surface the offending heading.
+
+### Step 6 — Render PR body and issue section
+
+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.
+
+**Strip template frontmatter first.** Both `templates/issue-breakdown-pr-body-template.md` and `templates/issue-breakdown-issue-section.md` carry a leading YAML frontmatter block (`---\n…\n---\n`) required by `scripts/check-frontmatter.ts`. Before any placeholder substitution, peel off that block so it never reaches a PR body or issue update — leaking template metadata is user-visible noise *and* breaks the deterministic `<!-- BEGIN issue-breakdown:<slug> --> … <!-- END issue-breakdown:<slug> -->` sentinel matching on re-runs (an injected frontmatter block shifts the byte offsets the next render compares against). Concretely: read the template, drop everything from the first line up to and including the second `---` line on a line by itself, then operate on the remaining body.
+
+The PR body file is the frontmatter-stripped template body with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md` (which has no frontmatter to strip).
+
+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place with the frontmatter-stripped issue-section template body; if absent, appending that frontmatter-stripped body at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.
+
+### Step 7 — Per-slice loop (sequential)
+
+For each slice in document order:
+
+1. Compute branch name `feat/<slug>-slice-<NN>-<short>` (truncate `<short>` so total ≤ 60 chars).
+2. `git switch -c <branch> <integration-branch>` (the value resolved in Step 1 — `main` in Shape A, `develop` in Shape B). If the branch exists remotely, append `-NN` numeric suffix and retry.
+3. `git commit --allow-empty -m "chore(<area>): scaffold <T-<AREA>-NNN> slice"`.
+4. `git push -u origin <branch>`.
+5. `gh pr create --draft --base <integration-branch> --head <branch> --title "feat(<area>): <goal> (slice <NN>/<N>)" --body-file .issue-breakdown-staging/slice-<NN>.md`.
+6. Capture the PR number; record into the run log.
+7. `git switch <integration-branch>` before the next iteration so each slice branches off the integration branch.
+
+If any step fails, abort the run. Partial state is recoverable on re-run via the idempotency check.
+
+### Step 8 — Update parent issue body
+
+```bash
+gh issue edit <n> --body-file .issue-breakdown-staging/issue-body.md
+```
+
+### Step 9 — Audit log
+
+Append to `specs/<slug>/issue-breakdown-log.md` (create if absent — no frontmatter required):
+
+```markdown
+## <YYYY-MM-DD HH:MM> — issue #<n>, run #<run-id>
+
+Opened slices:
+- slice 01 — feat/<slug>-slice-01-... → PR #<x>
+- slice 02 — feat/<slug>-slice-02-... → PR #<y>
+
+Skipped (prior run): none / [list]
+Aborted: none / [list with reason]
+```
+
+### Step 10 — Hand-off note
+
+Append one dated line to the `## Hand-off notes` free-form section of `specs/<slug>/workflow-state.md`:
+
+```text
+2026-05-02 (issue-breakdown): opened N draft PRs for issue #<n> (#<x>-#<y>).
+```
+
+### Step 11 — Cleanup
+
+`rm -rf .issue-breakdown-staging/` at end of run.
```

**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Persist audit/workflow edits before cleanup**

This flow appends to tracked files (`specs/<slug>/issue-breakdown-log.md` and `workflow-state.md`) but then immediately cleans up and exits without any commit/push step for those edits. After a successful run, the working tree stays dirty (which conflicts with Step 1’s `git status --porcelain` clean-tree gate on reruns) and the audit trail can be lost unless the operator performs undocumented manual git actions.

Useful? React with 👍 / 👎.

### Review Comment 3176573551

- Author: Luis85
- Path: .claude/agents/issue-breakdown.md
- Line: 66
- Commit: 194eb11b2e581101d6327a56a72267312bd89da2
- Created: 2026-05-02T11:43:20Z
- Updated: 2026-05-02T11:43:20Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176573551

```diff
@@ -0,0 +1,148 @@
+---
+name: issue-breakdown
+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-breakdown** agent.
+
+## Scope
+
+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.
+2. `docs/issue-breakdown-track.md` — methodology doc.
+3. `templates/tasks-template.md` — the layout you parse.
+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.
+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.
+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed.
+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != "OPEN"`.
+- `git status --porcelain` — refuse if working tree is dirty.
+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.
+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.
+  3. Otherwise fall back to `main`.
+
+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.
+
+### Step 2 — Resolve spec lineage
+
+Try in order:
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface "run `/spec:tasks` first" and exit.
+
+### Step 4 — Idempotency check
+
+```bash
+gh pr list --search "in:body issue-breakdown-slice issue-<n>" --state all --json number,headRefName,title,body
+```
+
+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).
+
+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search "Refs #<n>" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.
+
+### Step 5 — Parse tasks.md
+
+Parse `specs/<slug>/tasks.md` per the spec's "Slicing input" section:
+
+- Required headings: `## Parallelisable batches`, `## Task list`.
+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).
+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\d{3})\s+([🧪🔨📐📚🚀🪓\s]+?)\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.
```

Addressed in 49eed00 (maintainer-directed continuation past the 3-round soft cap).

`.claude/agents/issue-breakdown.md` Step 5 + the design spec's "Slicing input" table now require **only** a file with at least one `### T-<AREA>-NNN …` heading and a `**Description:**` bullet under it. Every other anchor is optional with a documented synthesised default:

- `## Task list` absent → every `### T-…` heading in the file is a task.
- `## Parallelisable batches` absent → synthesise a single batch containing every task in document order (one PR). Surface the synthesis at Step 6 confirm so the user can spot it before opening anything.
- `## Quality gate` absent → use the default DoD shipped in `templates/issue-breakdown-pr-body-template.md`.
- Per-task `**Definition of done:**` / `**Depends on:**` / `**Satisfies:**` absent → graceful fallbacks (no per-task DoD aggregation, no batch-independence cross-check, no spec-lineage line).

Heading regex relaxed to accept either em-dash (`—`) or ASCII hyphen-with-spaces (`-`) and an optional emoji-block: `^### (T-[A-Z0-9]+-\d{3})(?:\s+([🧪🔨📐📚🚀🪓\s]+?))?\s+[—-]\s+(.+)$`. Verified against `specs/version-0-6-plan/tasks.md` (legacy shape) and `templates/tasks-template.md` (canonical shape) — both now parse.

### Review Comment 3176573624

- Author: Luis85
- Path: .claude/agents/issue-breakdown.md
- Line: 128
- Commit: 194eb11b2e581101d6327a56a72267312bd89da2
- Created: 2026-05-02T11:43:24Z
- Updated: 2026-05-02T11:43:25Z
- URL: https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176573624

```diff
@@ -0,0 +1,148 @@
+---
+name: issue-breakdown
+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.
+tools: [Read, Edit, Write, Bash, Grep, Glob]
+model: sonnet
+color: cyan
+---
+
+You are the **issue-breakdown** agent.
+
+## Scope
+
+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.
+
+## Read first
+
+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.
+2. `docs/issue-breakdown-track.md` — methodology doc.
+3. `templates/tasks-template.md` — the layout you parse.
+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.
+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.
+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.
+
+## Procedure
+
+### Step 1 — Pre-flight
+
+- `gh auth status` must succeed.
+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != "OPEN"`.
+- `git status --porcelain` — refuse if working tree is dirty.
+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:
+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.
+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.
+  3. Otherwise fall back to `main`.
+
+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.
+
+### Step 2 — Resolve spec lineage
+
+Try in order:
+
+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.
+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.
+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.
+
+### Step 3 — Verify gate
+
+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface "run `/spec:tasks` first" and exit.
+
+### Step 4 — Idempotency check
+
+```bash
+gh pr list --search "in:body issue-breakdown-slice issue-<n>" --state all --json number,headRefName,title,body
+```
+
+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).
+
+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search "Refs #<n>" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.
+
+### Step 5 — Parse tasks.md
+
+Parse `specs/<slug>/tasks.md` per the spec's "Slicing input" section:
+
+- Required headings: `## Parallelisable batches`, `## Task list`.
+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).
+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\d{3})\s+([🧪🔨📐📚🚀🪓\s]+?)\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.
+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.
+- `🪓 may-slice` flag is present when the captured `<emoji-block>` contains `🪓` (anywhere in the run); such tasks override the batch grouping and split into their own slice using the `**Slice plan:**` line. Tasks without `🪓` are batched per `## Parallelisable batches`.
+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).
+
+Refuse if any required anchor is missing. Surface the offending heading.
+
+### Step 6 — Render PR body and issue section
+
+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.
+
+**Strip template frontmatter first.** Both `templates/issue-breakdown-pr-body-template.md` and `templates/issue-breakdown-issue-section.md` carry a leading YAML frontmatter block (`---\n…\n---\n`) required by `scripts/check-frontmatter.ts`. Before any placeholder substitution, peel off that block so it never reaches a PR body or issue update — leaking template metadata is user-visible noise *and* breaks the deterministic `<!-- BEGIN issue-breakdown:<slug> --> … <!-- END issue-breakdown:<slug> -->` sentinel matching on re-runs (an injected frontmatter block shifts the byte offsets the next render compares against). Concretely: read the template, drop everything from the first line up to and including the second `---` line on a line by itself, then operate on the remaining body.
+
+The PR body file is the frontmatter-stripped template body with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md` (which has no frontmatter to strip).
+
+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place with the frontmatter-stripped issue-section template body; if absent, appending that frontmatter-stripped body at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.
+
+### Step 7 — Per-slice loop (sequential)
+
+For each slice in document order:
+
+1. Compute branch name `feat/<slug>-slice-<NN>-<short>` (truncate `<short>` so total ≤ 60 chars).
+2. `git switch -c <branch> <integration-branch>` (the value resolved in Step 1 — `main` in Shape A, `develop` in Shape B). If the branch exists remotely, append `-NN` numeric suffix and retry.
+3. `git commit --allow-empty -m "chore(<area>): scaffold <T-<AREA>-NNN> slice"`.
+4. `git push -u origin <branch>`.
+5. `gh pr create --draft --base <integration-branch> --head <branch> --title "feat(<area>): <goal> (slice <NN>/<N>)" --body-file .issue-breakdown-staging/slice-<NN>.md`.
+6. Capture the PR number; record into the run log.
+7. `git switch <integration-branch>` before the next iteration so each slice branches off the integration branch.
+
+If any step fails, abort the run. Partial state is recoverable on re-run via the idempotency check.
+
+### Step 8 — Update parent issue body
+
+```bash
+gh issue edit <n> --body-file .issue-breakdown-staging/issue-body.md
+```
+
+### Step 9 — Audit log
+
+Append to `specs/<slug>/issue-breakdown-log.md` (create if absent — no frontmatter required):
+
+```markdown
+## <YYYY-MM-DD HH:MM> — issue #<n>, run #<run-id>
+
+Opened slices:
+- slice 01 — feat/<slug>-slice-01-... → PR #<x>
+- slice 02 — feat/<slug>-slice-02-... → PR #<y>
+
+Skipped (prior run): none / [list]
+Aborted: none / [list with reason]
+```
+
+### Step 10 — Hand-off note
+
+Append one dated line to the `## Hand-off notes` free-form section of `specs/<slug>/workflow-state.md`:
+
+```text
+2026-05-02 (issue-breakdown): opened N draft PRs for issue #<n> (#<x>-#<y>).
+```
+
+### Step 11 — Cleanup
+
+`rm -rf .issue-breakdown-staging/` at end of run.
```

Addressed in 49eed00 (maintainer-directed continuation past the 3-round soft cap).

New Step 10.5 in `.claude/agents/issue-breakdown.md` cuts a `chore/issue-breakdown-audit-issue-<n>-<runid>` branch from the integration branch, stages and commits the two appends (`specs/<slug>/issue-breakdown-log.md` and `specs/<slug>/workflow-state.md`), pushes, and opens a non-draft `chore(issue-breakdown): record run for issue #<n>` PR. Working tree is clean for the next run; Step 1's `git status --porcelain` gate no longer trips on the prior run's audit trail.

The `.claude/settings.json` deny rules on `main` / `develop` are honoured — the housekeeping branch uses the `chore/` prefix, which the default permissions allow. If the push is denied for some other reason (operator running against a repo with stricter `chore/*` policy), the agent surfaces the failure with the local commit SHA so the audit trail can be rescued manually rather than silently swallowed. Conductor skill, methodology doc, and design spec all updated to reference Step 10.5 in their flow diagrams and outputs sections.

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
    "id": 3617672781,
    "node_id": "PR_kwDOSNUxQM7XoU5N",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
    "number": 184,
    "state": "closed",
    "locked": false,
    "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
    "user": {
      "login": "Luis85",
      "id": 3923861,
      "node_id": "MDQ6VXNlcjM5MjM4NjE=",
      "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
      "gravatar_id": "",
      "url": "https://api.github.com/users/Luis85",
      "html_url": "https://github.com/Luis85",
      "followers_url": "https://api.github.com/users/Luis85/followers",
      "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
      "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
      "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
      "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
      "organizations_url": "https://api.github.com/users/Luis85/orgs",
      "repos_url": "https://api.github.com/users/Luis85/repos",
      "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
      "received_events_url": "https://api.github.com/users/Luis85/received_events",
      "type": "User",
      "user_view_type": "public",
      "site_admin": false
    },
    "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-05-02T10:51:29Z",
    "updated_at": "2026-05-02T11:55:20Z",
    "closed_at": "2026-05-02T11:55:18Z",
    "merged_at": "2026-05-02T11:55:18Z",
    "merge_commit_sha": "a8c7b3e2fff6e67a39a67abc5c119780139ac01f",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/49eed00ab456fb364073757b62ddaa4c60378d52",
    "head": {
      "label": "Luis85:feat/issue-breakdown-phase-1",
      "ref": "feat/issue-breakdown-phase-1",
      "sha": "49eed00ab456fb364073757b62ddaa4c60378d52",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "base": {
      "label": "Luis85:main",
      "ref": "main",
      "sha": "d5c50716ad479d18d63632ce91f71e0e98fb292d",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "repo": {
        "id": 1221931328,
        "node_id": "R_kgDOSNUxQA",
        "name": "agentic-workflow",
        "full_name": "Luis85/agentic-workflow",
        "private": false,
        "owner": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "html_url": "https://github.com/Luis85/agentic-workflow",
        "description": "Specorator Workflow - spec-driven, agentic development workflow template for Claude Code. Specs first, code second.",
        "fork": false,
        "url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "forks_url": "https://api.github.com/repos/Luis85/agentic-workflow/forks",
        "keys_url": "https://api.github.com/repos/Luis85/agentic-workflow/keys{/key_id}",
        "collaborators_url": "https://api.github.com/repos/Luis85/agentic-workflow/collaborators{/collaborator}",
        "teams_url": "https://api.github.com/repos/Luis85/agentic-workflow/teams",
        "hooks_url": "https://api.github.com/repos/Luis85/agentic-workflow/hooks",
        "issue_events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events{/number}",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/events",
        "assignees_url": "https://api.github.com/repos/Luis85/agentic-workflow/assignees{/user}",
        "branches_url": "https://api.github.com/repos/Luis85/agentic-workflow/branches{/branch}",
        "tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/tags",
        "blobs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/blobs{/sha}",
        "git_tags_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/tags{/sha}",
        "git_refs_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/refs{/sha}",
        "trees_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/trees{/sha}",
        "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/{sha}",
        "languages_url": "https://api.github.com/repos/Luis85/agentic-workflow/languages",
        "stargazers_url": "https://api.github.com/repos/Luis85/agentic-workflow/stargazers",
        "contributors_url": "https://api.github.com/repos/Luis85/agentic-workflow/contributors",
        "subscribers_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscribers",
        "subscription_url": "https://api.github.com/repos/Luis85/agentic-workflow/subscription",
        "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits{/sha}",
        "git_commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/git/commits{/sha}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/comments{/number}",
        "issue_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments{/number}",
        "contents_url": "https://api.github.com/repos/Luis85/agentic-workflow/contents/{+path}",
        "compare_url": "https://api.github.com/repos/Luis85/agentic-workflow/compare/{base}...{head}",
        "merges_url": "https://api.github.com/repos/Luis85/agentic-workflow/merges",
        "archive_url": "https://api.github.com/repos/Luis85/agentic-workflow/{archive_format}{/ref}",
        "downloads_url": "https://api.github.com/repos/Luis85/agentic-workflow/downloads",
        "issues_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues{/number}",
        "pulls_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls{/number}",
        "milestones_url": "https://api.github.com/repos/Luis85/agentic-workflow/milestones{/number}",
        "notifications_url": "https://api.github.com/repos/Luis85/agentic-workflow/notifications{?since,all,participating}",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/labels{/name}",
        "releases_url": "https://api.github.com/repos/Luis85/agentic-workflow/releases{/id}",
        "deployments_url": "https://api.github.com/repos/Luis85/agentic-workflow/deployments",
        "created_at": "2026-04-26T21:29:00Z",
        "updated_at": "2026-05-08T12:38:10Z",
        "pushed_at": "2026-05-08T12:49:38Z",
        "git_url": "git://github.com/Luis85/agentic-workflow.git",
        "ssh_url": "git@github.com:Luis85/agentic-workflow.git",
        "clone_url": "https://github.com/Luis85/agentic-workflow.git",
        "svn_url": "https://github.com/Luis85/agentic-workflow",
        "homepage": "https://luis85.github.io/agentic-workflow/",
        "size": 4439,
        "stargazers_count": 0,
        "watchers_count": 0,
        "language": "TypeScript",
        "has_issues": true,
        "has_projects": false,
        "has_downloads": true,
        "has_wiki": false,
        "has_pages": true,
        "has_discussions": false,
        "forks_count": 0,
        "mirror_url": null,
        "archived": false,
        "disabled": false,
        "open_issues_count": 33,
        "license": {
          "key": "mit",
          "name": "MIT License",
          "spdx_id": "MIT",
          "url": "https://api.github.com/licenses/mit",
          "node_id": "MDc6TGljZW5zZTEz"
        },
        "allow_forking": true,
        "is_template": false,
        "web_commit_signoff_required": false,
        "has_pull_requests": true,
        "pull_request_creation_policy": "all",
        "topics": [
          "agentic-development",
          "ai-workflow",
          "claude-ai",
          "spec-driven-development",
          "workflow-template"
        ],
        "visibility": "public",
        "forks": 0,
        "open_issues": 33,
        "watchers": 0,
        "default_branch": "develop"
      }
    },
    "_links": {
      "self": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/184"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/49eed00ab456fb364073757b62ddaa4c60378d52"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 21,
    "changed_files": 19,
    "additions": 642,
    "deletions": 12
  },
  "comments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363643919",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363643919",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "id": 4363643919,
      "node_id": "IC_kwDOSNUxQM8AAAABBBfsDw",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-02T11:01:09Z",
      "updated_at": "2026-05-02T11:01:09Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363643919/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363655538",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363655538",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "id": 4363655538,
      "node_id": "IC_kwDOSNUxQM8AAAABBBgZcg",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-02T11:07:56Z",
      "updated_at": "2026-05-02T11:07:56Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363655538/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363662532",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363662532",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "id": 4363662532,
      "node_id": "IC_kwDOSNUxQM8AAAABBBg0xA",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-02T11:13:07Z",
      "updated_at": "2026-05-02T11:13:07Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363662532/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363670637",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363670637",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "id": 4363670637,
      "node_id": "IC_kwDOSNUxQM8AAAABBBhUbQ",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-02T11:18:43Z",
      "updated_at": "2026-05-02T11:18:43Z",
      "body": "**Loop cap reached — 3 author↔Codex round-trips complete; round 4 has 1 open P2 finding awaiting human direction.**\n\nPer `feedback_pr_review_loop.md`, the soft cap of 3 rounds is now reached on this PR. Summary of the loop so far:\n\n| Round | Head SHA | Codex findings | Resolution |\n|---|---|---|---|\n| 1 | `ee001f5` | P1 hard-coded `main` (`.claude/agents/issue-breakdown.md`); P2 `AGENTS.md` \"Read-only\" wording | Both fixed in `4e9bf98` (integration-branch detection + accurate writes summary) |\n| 2 | `4e9bf98` | P1 parser regex rejected multi-emoji `🔨🪓` headings | Fixed in `bcbca6a` (broadened heading contract + spec aligned) |\n| 3 | `bcbca6a` | P1 `/issue:breakdown` `allowed-tools` missing `Agent` | Fixed in `8252e87` |\n| 4 | `8252e87` | **P2 — strip template frontmatter before writing GitHub bodies** ([thread](https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176546228)) | **Open** |\n\nRound-4 finding is net-new (template hygiene class, not a regeneration of round-1/2/3). It's tractable in one edit (add a frontmatter-strip step to the agent's Step 6 render path), but I'm pausing autonomous fixing here per the soft-cap escalation contract.\n\nOpen question for the maintainer:\n\n- **Continue** the loop (one more push to address the round-4 P2)?\n- **Defer** the P2 to a follow-up PR (the templates currently have YAML frontmatter required by `check:frontmatter`, so the renderer must learn to strip it — a small, isolated change)?\n- **Merge as-is** if the maintainer judges the P2 cosmetic enough to accept against the \"ship Phase 1 then dogfood\" plan?\n\nCI green, `mergeStateStatus == CLEAN`, `mergeable == MERGEABLE`. Awaiting human direction.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363670637/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363673550",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363673550",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "id": 4363673550,
      "node_id": "IC_kwDOSNUxQM8AAAABBBhfzg",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-02T11:20:44Z",
      "updated_at": "2026-05-02T11:20:44Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363673550/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363690961",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363690961",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "id": 4363690961,
      "node_id": "IC_kwDOSNUxQM8AAAABBBij0Q",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-02T11:32:22Z",
      "updated_at": "2026-05-02T11:32:22Z",
      "body": "**Escalation — round 5 reached, multiple blocking signals; pausing autonomous loop.**\n\nThree concurrent issues need maintainer triage. I am stopping autonomous fixes here per the soft-cap escalation contract.\n\n### 1. CI `check:token-budget` deterministically fails (not a flake)\n\n`Verify` on `dbfca99` failed with:\n\n```\n- always-loaded chain (CLAUDE.md + AGENTS.md + memory/constitution.md + .claude/memory/MEMORY.md) = 20562 bytes; cap 20480\n```\n\nRe-ran via `gh run rerun 25250745567 --failed` → **failed again with the identical 20562-byte total**. Locally on this branch (worktree at `dbfca99`):\n\n```\n$ wc -c CLAUDE.md AGENTS.md memory/constitution.md .claude/memory/MEMORY.md\n 5211 CLAUDE.md\n 8336 AGENTS.md\n 3958 memory/constitution.md\n 2961 .claude/memory/MEMORY.md\n20466 total\n$ npm run check:token-budget\ncheck:token-budget: ok\n```\n\nConfirmed:\n\n- Local files match HEAD blob bytes (`git cat-file -s` returns 5211 / 8336 / 3958 / 2961). No CRLF on any always-loaded file (Node `readFileSync(...).includes('\\r\\n')` = `false` for all four). `git ls-files --eol` reports `i/lf w/lf` for all four.\n- Only file changed in `dbfca99` vs `8252e87` is `.claude/agents/issue-breakdown.md`, which is **not** in the always-loaded chain. CI was green on `8252e87`. The 96-byte CI-vs-local delta on `dbfca99` is therefore unexplained from the diff alone.\n\nPossible causes worth investigating: a hidden file the script picks up that I cannot see locally, a `.gitattributes` interaction on Linux runners, `core.autocrlf` policy on the runner, or a build-time generation step that mutates one of the four files. The check script (`scripts/check-token-budget.ts`) is straightforward `fs.statSync().size` summed over a hard-coded list, so the discrepancy is on the bytes side, not the logic side.\n\n### 2. Codex round-5 P1 — parser too strict for currently-complete features\n\n[Thread](https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554287). The Step 5 parser requires `## Task list`, `## Parallelisable batches`, and the new emoji-block heading shape (`### T-<AREA>-NNN <emoji-block> — <short title>`), but every `tasks.md: complete` feature in this repo predates that template — verified against `specs/version-0-6-plan/tasks.md`:\n\n```\n### T-V06-001 - Decide steering profile location\n### T-V06-002 - Fill Specorator product steering\n…\n```\n\nNo emoji, hyphen instead of em-dash, no `## Task list` heading. The parser hard-stops with `parse-error` against every existing feature. Phase 1 ships a conductor that cannot run on any current `/spec:tasks`-complete feature without first migrating each feature's `tasks.md` to the new template. This was not flagged as a known limitation in either the spec or the methodology doc.\n\nOptions for triage:\n- **Migrate the existing tasks.md files** to the template's `## Task list` + `## Parallelisable batches` shape as part of Phase 1 (separate PRs).\n- **Relax the parser** to accept either heading shape (legacy `### T-... - …` or new `### T-... <emoji> — …`) and synthesise a single trivial batch when `## Parallelisable batches` is absent.\n- **Document as a Phase 1 limitation** and ship; first dogfood feature that uses the new template will be the first the conductor can act on.\n\n### 3. Codex round-5 P1 — audit / workflow edits not persisted before cleanup\n\n[Thread](https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554288). Step 9 + Step 10 append to `specs/<slug>/issue-breakdown-log.md` and `workflow-state.md`, then Step 11 deletes the staging dir and the agent exits. There is no `git add` + commit + push step for those edits.\n\nOutcome: after a successful run, the working tree is dirty. The next `/issue:breakdown` invocation refuses at Step 1's `git status --porcelain` clean-tree gate. The audit trail also lives only in the operator's working tree until they remember to commit by hand. Neither the spec nor the methodology doc documents this required manual follow-up.\n\nTriage option: add a Step 9.5 / 10.5 that stages and commits these two edits on the integration branch's local copy (or, more cleanly, on a tiny housekeeping branch the operator can fast-forward in). The `.claude/settings.json` deny rule on direct main pushes still applies, so the commit either rides a topic branch or is left for the operator to push as part of issue-breakdown bookkeeping.\n\n### Loop summary\n\n| Round | Head SHA | Findings | Status |\n|---|---|---|---|\n| 1 | `ee001f5` | P1 hard-coded `main`; P2 AGENTS.md \"Read-only\" | Fixed in `4e9bf98` |\n| 2 | `4e9bf98` | P1 multi-emoji parser regex | Fixed in `bcbca6a` |\n| 3 | `bcbca6a` | P1 `/issue:breakdown` allowed-tools missing `Agent` | Fixed in `8252e87` |\n| 4 | `8252e87` | P2 strip template frontmatter | Fixed in `dbfca99` |\n| 5 | `dbfca99` | **CI token-budget fail (deterministic, env-specific)**; **P1 parser too strict for legacy tasks.md**; **P1 audit edits not persisted** | **Open — escalating** |\n\nThe two new P1s in round 5 are net-new defect classes (template-coverage and persistence-ordering), not regenerations of rounds 1–4 — but they are substantive enough that I do not want to keep editing the conductor without your call on direction. Combined with the CI environment-specific failure that I cannot reproduce locally, the right move is to hand off.\n\nAwaiting maintainer triage on:\n- Which option to take for the parser-strictness P1.\n- Whether to add the persistence step now or split to a follow-up PR.\n- Where the 96-byte CI-vs-local discrepancy on the always-loaded chain is coming from.\n\nBranch tip is `dbfca99`. PR link: https://github.com/Luis85/agentic-workflow/pull/184",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363690961/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363698481",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363698481",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "id": 4363698481,
      "node_id": "IC_kwDOSNUxQM8AAAABBBjBMQ",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-02T11:37:11Z",
      "updated_at": "2026-05-02T11:37:11Z",
      "body": "**CI byte-discrepancy resolved — merged `origin/main` into the branch (`a5979a6`) and trimmed the issue-breakdown row in `AGENTS.md` to fit the cap (`194eb11`).**\n\nRoot cause of the local-vs-CI 96-byte delta: GitHub Actions checks out `refs/pull/184/merge`, the simulated PR-head + base merge ref, so CI saw the merged state of `dbfca99` + `origin/main`. PR #175 (v06 steering profile) had landed on `main` in the meantime, adding a \"Read these first\" line referencing `docs/specorator-product/` to `AGENTS.md` — that plus my new opt-in tracks row in `CLAUDE.md` pushed the always-loaded chain to 20562 bytes. Pre-merge worktrees only saw 20466 bytes locally, which is why I couldn't reproduce.\n\nAfter merge, my issue-breakdown row in `AGENTS.md` is trimmed to `Post-tasks. Issue → draft PRs. Appends log + hand-off.` and the parenthetical ADR-0022 link is dropped (the methodology doc already references it). Always-loaded chain is now 20480 bytes — exactly at the cap. `npm run verify` green locally on `194eb11`.\n\nStill open from round 5 (no autonomous fix yet — soft cap reached, awaiting maintainer direction):\n\n1. **P1 — parser too strict for legacy tasks.md** ([thread](https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554287)). Every currently `tasks.md: complete` feature uses the legacy `### T-AREA-NNN - title` shape (no emoji, hyphen) — the new parser hard-stops on all of them. Three options outlined in the previous escalation comment.\n2. **P1 — audit / workflow edits not persisted before cleanup** ([thread](https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554288)). Step 9 + 10 leave the working tree dirty with no commit step, conflicting with Step 1's clean-tree gate on re-run.\n\nAwaiting your call on whether to address both in this PR or split to follow-ups before merge.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363698481/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363707697",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363707697",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "id": 4363707697,
      "node_id": "IC_kwDOSNUxQM8AAAABBBjlMQ",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-02T11:43:26Z",
      "updated_at": "2026-05-02T11:43:26Z",
      "body": "@codex review",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363707697/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363713340",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363713340",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "id": 4363713340,
      "node_id": "IC_kwDOSNUxQM8AAAABBBj7PA",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-02T11:47:04Z",
      "updated_at": "2026-05-02T11:47:04Z",
      "body": "Codex Review: Didn't find any major issues. :rocket:\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363713340/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363716927",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363716927",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "id": 4363716927,
      "node_id": "IC_kwDOSNUxQM8AAAABBBkJPw",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-02T11:49:22Z",
      "updated_at": "2026-05-02T11:49:22Z",
      "body": "**Codex re-review on `49eed00` is overdue (~10 min since `@codex review` request).**\n\nStatus snapshot:\n\n- Head SHA: `49eed00`.\n- CI: all green (Verify, gitleaks, pr-title, typos, GitGuardian).\n- `mergeStateStatus`: CLEAN. `mergeable`: MERGEABLE. `reviewDecision`: empty (no human review requested).\n- Codex's most recent review is still on `dbfca99` from 11:26 UTC (round-5 findings — both addressed in `49eed00`).\n\n`49eed00` closes both round-5 P1s with explicit reply threads on the existing comments (parser strictness + audit persistence). Loop history covers six rounds; every Codex finding through round 5 is either fixed in code or has a closing reply on the originating thread.\n\nSuggested next step for the maintainer:\n- Either trigger a fresh `@codex review` (sometimes the connector misses a request after rapid back-to-back rounds), or\n- Merge based on CI + the round-5 fix coverage and your read of the diff.\n\nStanding down on the autonomous loop here. Branch tip is `49eed00`, PR https://github.com/Luis85/agentic-workflow/pull/184.",
      "author_association": "OWNER",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363716927/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": null
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363720694",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#issuecomment-4363720694",
      "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
      "id": 4363720694,
      "node_id": "IC_kwDOSNUxQM8AAAABBBkX9g",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "created_at": "2026-05-02T11:51:52Z",
      "updated_at": "2026-05-02T11:51:52Z",
      "body": "Codex Review: Didn't find any major issues. More of your lovely PRs please.\n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "author_association": "NONE",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/comments/4363720694/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "performed_via_github_app": {
        "id": 1144995,
        "client_id": "Iv23liVemv8A9if9v0F2",
        "slug": "chatgpt-codex-connector",
        "node_id": "A_kwHOAOQ6Gs4AEXij",
        "owner": {
          "login": "openai",
          "id": 14957082,
          "node_id": "MDEyOk9yZ2FuaXphdGlvbjE0OTU3MDgy",
          "avatar_url": "https://avatars.githubusercontent.com/u/14957082?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/openai",
          "html_url": "https://github.com/openai",
          "followers_url": "https://api.github.com/users/openai/followers",
          "following_url": "https://api.github.com/users/openai/following{/other_user}",
          "gists_url": "https://api.github.com/users/openai/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/openai/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/openai/subscriptions",
          "organizations_url": "https://api.github.com/users/openai/orgs",
          "repos_url": "https://api.github.com/users/openai/repos",
          "events_url": "https://api.github.com/users/openai/events{/privacy}",
          "received_events_url": "https://api.github.com/users/openai/received_events",
          "type": "Organization",
          "user_view_type": "public",
          "site_admin": false
        },
        "name": "ChatGPT Codex Connector",
        "description": "Bring ChatGPT and Codex to your GitHub repositories.",
        "external_url": "https://www.chatgpt.com",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "created_at": "2025-02-14T01:37:05Z",
        "updated_at": "2026-04-20T16:37:15Z",
        "permissions": {
          "actions": "write",
          "checks": "read",
          "contents": "write",
          "emails": "read",
          "issues": "write",
          "metadata": "read",
          "pull_requests": "write",
          "statuses": "read",
          "workflows": "write"
        },
        "events": [
          "check_run",
          "check_suite",
          "commit_comment",
          "issues",
          "issue_comment",
          "pull_request",
          "pull_request_review",
          "pull_request_review_comment",
          "pull_request_review_thread",
          "repository",
          "status",
          "sub_issues"
        ]
      }
    }
  ],
  "events": [
    {
      "id": 25093370711,
      "node_id": "HRDE_lADOSNUxQM8AAAABBGUlgM8AAAAF165zVw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093370711",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "head_ref_deleted",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:55:20Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093370435,
      "node_id": "CE_lADOSNUxQM8AAAABBGUlgM8AAAAF165yQw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093370435",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "closed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:55:18Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093370428,
      "node_id": "ME_lADOSNUxQM8AAAABBGUlgM8AAAAF165yPA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093370428",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "merged",
      "commit_id": "a8c7b3e2fff6e67a39a67abc5c119780139ac01f",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/a8c7b3e2fff6e67a39a67abc5c119780139ac01f",
      "created_at": "2026-05-02T11:55:18Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093343754,
      "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF164KCg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093343754",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:51:54Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093343742,
      "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF164J_g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093343742",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:51:54Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093305553,
      "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16100Q",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093305553",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:47:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093305540,
      "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF1610xA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093305540",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:47:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093273552,
      "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16z30A",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093273552",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:43:28Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093273534,
      "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF16z3vg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093273534",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:43:28Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093269008,
      "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16zmEA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093269008",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "referenced",
      "commit_id": "49eed00ab456fb364073757b62ddaa4c60378d52",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/49eed00ab456fb364073757b62ddaa4c60378d52",
      "created_at": "2026-05-02T11:43:05Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093210640,
      "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16wCEA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093210640",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "referenced",
      "commit_id": "194eb11b2e581101d6327a56a72267312bd89da2",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/194eb11b2e581101d6327a56a72267312bd89da2",
      "created_at": "2026-05-02T11:36:43Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093072291,
      "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16nlow",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093072291",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:20:46Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093072277,
      "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF16nllQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093072277",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:20:46Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093070717,
      "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16nffQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093070717",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "referenced",
      "commit_id": "dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f",
      "created_at": "2026-05-02T11:20:33Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093013401,
      "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16j_mQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093013401",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:13:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093013393,
      "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF16j_kQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093013393",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:13:08Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25093012023,
      "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16j6Nw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25093012023",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "referenced",
      "commit_id": "8252e879607acd7ab8d87a474e9e467c956d696d",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/8252e879607acd7ab8d87a474e9e467c956d696d",
      "created_at": "2026-05-02T11:12:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25092974492,
      "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16hnnA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092974492",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:07:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25092974485,
      "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF16hnlQ",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092974485",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:07:57Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25092973342,
      "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16hjHg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092973342",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "referenced",
      "commit_id": "bcbca6a8b02743e4ecd8b34d211d74bfe6e371be",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/bcbca6a8b02743e4ecd8b34d211d74bfe6e371be",
      "created_at": "2026-05-02T11:07:47Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25092924934,
      "node_id": "SE_lADOSNUxQM8AAAABBGUlgM8AAAAF16emBg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092924934",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "subscribed",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:01:11Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25092924923,
      "node_id": "MEE_lADOSNUxQM8AAAABBGUlgM8AAAAF16el-w",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092924923",
      "actor": {
        "login": "codex",
        "id": 267193182,
        "node_id": "U_kgDOD-0LXg",
        "avatar_url": "https://avatars.githubusercontent.com/u/267193182?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/codex",
        "html_url": "https://github.com/codex",
        "followers_url": "https://api.github.com/users/codex/followers",
        "following_url": "https://api.github.com/users/codex/following{/other_user}",
        "gists_url": "https://api.github.com/users/codex/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/codex/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/codex/subscriptions",
        "organizations_url": "https://api.github.com/users/codex/orgs",
        "repos_url": "https://api.github.com/users/codex/repos",
        "events_url": "https://api.github.com/users/codex/events{/privacy}",
        "received_events_url": "https://api.github.com/users/codex/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "mentioned",
      "commit_id": null,
      "commit_url": null,
      "created_at": "2026-05-02T11:01:11Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 25092922214,
      "node_id": "REFE_lADOSNUxQM8AAAABBGUlgM8AAAAF16ebZg",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/25092922214",
      "actor": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "event": "referenced",
      "commit_id": "4e9bf984fbeeea8c376dfe8e49b10882ad442f32",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/4e9bf984fbeeea8c376dfe8e49b10882ad442f32",
      "created_at": "2026-05-02T11:00:51Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
        "id": 4368704896,
        "node_id": "PR_kwDOSNUxQM7XoU5N",
        "number": 184,
        "title": "feat(issue-breakdown): Phase 1 — conductor + agent + ADR-0022",
        "user": {
          "login": "Luis85",
          "id": 3923861,
          "node_id": "MDQ6VXNlcjM5MjM4NjE=",
          "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
          "gravatar_id": "",
          "url": "https://api.github.com/users/Luis85",
          "html_url": "https://github.com/Luis85",
          "followers_url": "https://api.github.com/users/Luis85/followers",
          "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
          "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
          "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
          "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
          "organizations_url": "https://api.github.com/users/Luis85/orgs",
          "repos_url": "https://api.github.com/users/Luis85/repos",
          "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
          "received_events_url": "https://api.github.com/users/Luis85/received_events",
          "type": "User",
          "user_view_type": "public",
          "site_admin": false
        },
        "labels": [],
        "state": "closed",
        "locked": false,
        "assignees": [],
        "milestone": null,
        "comments": 11,
        "created_at": "2026-05-02T10:51:29Z",
        "updated_at": "2026-05-02T11:55:20Z",
        "closed_at": "2026-05-02T11:55:18Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/184",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/184.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/184.patch",
          "merged_at": "2026-05-02T11:55:18Z"
        },
        "body": "## Summary\n\nPhase 1 of the issue-breakdown track (closes part of #183):\n\n- New conductor skill `/issue:breakdown <n>` (`.claude/skills/issue-breakdown/SKILL.md`).\n- Specialist agent (`.claude/agents/issue-breakdown.md`) with narrow tool list.\n- PR-body and issue-section templates under `templates/`.\n- Methodology doc `docs/issue-breakdown-track.md`.\n- ADR-0022 — adopt issue-breakdown track.\n- `.gitignore` entry for `.issue-breakdown-staging/`.\n- Registry entry in `tools/automation-registry.yml` for the new skill.\n- Cross-references in `AGENTS.md`, `CLAUDE.md`, `.claude/skills/README.md`, `.claude/commands/README.md`, `docs/sink.md`, `README.md`, `docs/workflow-overview.md`.\n\nPhase 2 (operational bot under `agents/operational/issue-breakdown-bot/`) is deferred to a follow-up PR per #183.\n\n## Notes for reviewers\n\n- `/issue:breakdown` intentionally skips the canonical `inputs/` intake gate that the shared conductor pattern (`_shared/conductor-pattern.md`) requires of new conductors. Rationale: the input is the GitHub issue + an already-completed `tasks.md`, not a fresh work package. Documented in `docs/issue-breakdown-track.md` and ADR-0022.\n- ADR-0022 explains the trade-offs that led to a post-/spec:tasks track instead of extending `/spec:tasks` itself.\n- Token-budget tightening: the AGENTS.md \\\"Eleven workflow-conductor skills\\\" sentence dropped its in-line list and now links to `.claude/skills/README.md` so the always-loaded chain stays under the 20480-byte cap.\n- Bootstrap caveat: this PR ships as one PR (chicken-and-egg) per the spec; future issues use `/issue:breakdown <n>` end-to-end.\n\n## Spec / design\n\n- Spec: docs/superpowers/specs/2026-05-02-issue-breakdown-design.md\n- Plan: docs/superpowers/plans/2026-05-02-issue-breakdown.md\n- ADR: docs/adr/0022-add-issue-breakdown-track.md\n- Tracking issue: #183 (PR #182 = spec + plan, already merged)\n\n## Test plan\n\n- [x] \\`npm run verify\\` green locally.\n- [x] \\`check:agents\\`, \\`check:commands\\`, \\`check:frontmatter\\`, \\`check:adr-index\\`, \\`check:links\\`, \\`check:token-budget\\`, \\`test:scripts\\` (automation registry) all pass.\n- [ ] Reviewer-driven dogfood: open a tracking issue, run the conductor against it, observe N draft PRs + an updated \\`## Work packages\\` section.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/reactions",
          "total_count": 1,
          "+1": 1,
          "-1": 0,
          "laugh": 0,
          "hooray": 0,
          "confused": 0,
          "heart": 0,
          "rocket": 0,
          "eyes": 0
        },
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/184/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4214853267,
      "node_id": "PRR_kwDOSNUxQM77OY6T",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `ee001f5fa7`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214853267",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214853267"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T10:54:45Z",
      "commit_id": "ee001f5fa79d86aa4fab570ad730862f1d0b24b6"
    },
    {
      "id": 4214858319,
      "node_id": "PRR_kwDOSNUxQM77OaJP",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214858319",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214858319"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T11:00:58Z",
      "commit_id": "4e9bf984fbeeea8c376dfe8e49b10882ad442f32"
    },
    {
      "id": 4214858369,
      "node_id": "PRR_kwDOSNUxQM77OaKB",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214858369",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214858369"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T11:01:02Z",
      "commit_id": "4e9bf984fbeeea8c376dfe8e49b10882ad442f32"
    },
    {
      "id": 4214861985,
      "node_id": "PRR_kwDOSNUxQM77ObCh",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `4e9bf984fb`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214861985",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214861985"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T11:03:52Z",
      "commit_id": "4e9bf984fbeeea8c376dfe8e49b10882ad442f32"
    },
    {
      "id": 4214864556,
      "node_id": "PRR_kwDOSNUxQM77Obqs",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214864556",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214864556"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T11:07:54Z",
      "commit_id": "bcbca6a8b02743e4ecd8b34d211d74bfe6e371be"
    },
    {
      "id": 4214866517,
      "node_id": "PRR_kwDOSNUxQM77OcJV",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `bcbca6a8b0`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214866517",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214866517"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T11:11:01Z",
      "commit_id": "bcbca6a8b02743e4ecd8b34d211d74bfe6e371be"
    },
    {
      "id": 4214867900,
      "node_id": "PRR_kwDOSNUxQM77Oce8",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214867900",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214867900"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T11:13:05Z",
      "commit_id": "8252e879607acd7ab8d87a474e9e467c956d696d"
    },
    {
      "id": 4214870903,
      "node_id": "PRR_kwDOSNUxQM77OdN3",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `8252e87960`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214870903",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214870903"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T11:17:04Z",
      "commit_id": "8252e879607acd7ab8d87a474e9e467c956d696d"
    },
    {
      "id": 4214873287,
      "node_id": "PRR_kwDOSNUxQM77OdzH",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214873287",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214873287"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T11:20:42Z",
      "commit_id": "dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f"
    },
    {
      "id": 4214876719,
      "node_id": "PRR_kwDOSNUxQM77Oeov",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "\n### 💡 Codex Review\n\nHere are some automated review suggestions for this pull request.\n\n**Reviewed commit:** `dbfca99fc2`\n    \n\n<details> <summary>ℹ️ About Codex in GitHub</summary>\n<br/>\n\n[Your team has set up Codex to review pull requests in this repo](https://chatgpt.com/codex/cloud/settings/general). Reviews are triggered when you\n- Open a pull request for review\n- Mark a draft as ready\n- Comment \"@codex review\".\n\nIf Codex has suggestions, it will comment; otherwise it will react with 👍.\n\n\n\n\nCodex can also answer questions or update the PR. Try commenting \"@codex address that feedback\".\n            \n</details>",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214876719",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214876719"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T11:26:12Z",
      "commit_id": "dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f"
    },
    {
      "id": 4214896908,
      "node_id": "PRR_kwDOSNUxQM77OjkM",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214896908",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214896908"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T11:43:20Z",
      "commit_id": "49eed00ab456fb364073757b62ddaa4c60378d52"
    },
    {
      "id": 4214896982,
      "node_id": "PRR_kwDOSNUxQM77OjlW",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?u=9599694aa1ec73a4621b906356073e3fd02d27e4&v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214896982",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "author_association": "OWNER",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#pullrequestreview-4214896982"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "submitted_at": "2026-05-02T11:43:24Z",
      "commit_id": "49eed00ab456fb364073757b62ddaa4c60378d52"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176526699",
      "pull_request_review_id": 4214853267,
      "id": 3176526699,
      "node_id": "PRRC_kwDOSNUxQM69VfNr",
      "diff_hunk": "@@ -0,0 +1,140 @@\n+---\n+name: issue-breakdown\n+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-breakdown** agent.\n+\n+## Scope\n+\n+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.\n+2. `docs/issue-breakdown-track.md` — methodology doc.\n+3. `templates/tasks-template.md` — the layout you parse.\n+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.\n+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.\n+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed.\n+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != \"OPEN\"`.\n+- `git status --porcelain` — refuse if working tree is dirty.\n+\n+### Step 2 — Resolve spec lineage\n+\n+Try in order:\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface \"run `/spec:tasks` first\" and exit.\n+\n+### Step 4 — Idempotency check\n+\n+```bash\n+gh pr list --search \"in:body issue-breakdown-slice issue-<n>\" --state all --json number,headRefName,title,body\n+```\n+\n+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).\n+\n+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search \"Refs #<n>\" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.\n+\n+### Step 5 — Parse tasks.md\n+\n+Parse `specs/<slug>/tasks.md` per the spec's \"Slicing input\" section:\n+\n+- Required headings: `## Parallelisable batches`, `## Task list`.\n+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).\n+- Per-task heading: `### T-<AREA>-NNN <emoji> — <short title>`.\n+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.\n+- `🪓 may-slice` tasks override the batch grouping — split into their own slice using the `**Slice plan:**` line.\n+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).\n+\n+Refuse if any required anchor is missing. Surface the offending heading.\n+\n+### Step 6 — Render PR body and issue section\n+\n+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.\n+\n+The PR body file is the template at `templates/issue-breakdown-pr-body-template.md` with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md`.\n+\n+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place; if absent, appending the template at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.\n+\n+### Step 7 — Per-slice loop (sequential)\n+\n+For each slice in document order:\n+\n+1. Compute branch name `feat/<slug>-slice-<NN>-<short>` (truncate `<short>` so total ≤ 60 chars).\n+2. `git switch -c <branch> main`. If branch exists remotely, append `-NN` numeric suffix and retry.\n+3. `git commit --allow-empty -m \"chore(<area>): scaffold <T-<AREA>-NNN> slice\"`.\n+4. `git push -u origin <branch>`.\n+5. `gh pr create --draft --base main --head <branch> --title \"feat(<area>): <goal> (slice <NN>/<N>)\" --body-file .issue-breakdown-staging/slice-<NN>.md`.",
      "path": ".claude/agents/issue-breakdown.md",
      "commit_id": "ee001f5fa79d86aa4fab570ad730862f1d0b24b6",
      "original_commit_id": "ee001f5fa79d86aa4fab570ad730862f1d0b24b6",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Base slice branches and PRs on integration branch**\n\nThis workflow hard-codes `main` for both branch creation and PR base, but this repo explicitly supports Shape B where topic branches are cut from `develop` and PRs land into `develop` (`docs/branching.md`). In Shape B projects, `/issue:breakdown` will generate slice branches from the wrong branch and open draft PRs against the release branch, forcing manual rework or recreation of every generated PR.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T10:54:45Z",
      "updated_at": "2026-05-02T10:54:45Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176526699",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176526699"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176526699"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176526699/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": 80,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 83,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 83,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176526700",
      "pull_request_review_id": 4214853267,
      "id": 3176526700,
      "node_id": "PRRC_kwDOSNUxQM69VfNs",
      "diff_hunk": "@@ -54,9 +54,10 @@ Repo = **template for spec-driven, agentic software development**. Defines workf\n | **Portfolio** *(opt-in)* | `.claude/agents/portfolio-manager.md` | P5 Express X/Y/Z cycles. Reads `specs/*/workflow-state.md`; never modifies spec artifacts. | [`docs/portfolio-track.md`](docs/portfolio-track.md) ([ADR-0009](docs/adr/0009-add-portfolio-manager-role.md)) |\n | **Project scaffolder** *(opt-in)* | `.claude/agents/project-scaffolder.md` | Source-led onboarding from collected docs/folders. State lives `scaffolding/<slug>/`. | [`docs/project-scaffolding-track.md`](docs/project-scaffolding-track.md) ([ADR-0011](docs/adr/0011-add-project-scaffolding-track.md)) |\n | **Quality assurance** *(opt-in)* | `.claude/skills/quality-assurance/SKILL.md` | ISO 9001-aligned readiness review. State lives `quality/<slug>/`. | [`docs/quality-assurance-track.md`](docs/quality-assurance-track.md) |\n+| **Issue-breakdown** *(opt-in)* | `.claude/agents/issue-breakdown.md` | Post-/spec:tasks. Decompose GitHub issue into draft PRs from `tasks.md`. Read-only on `specs/`. | [`docs/issue-breakdown-track.md`](docs/issue-breakdown-track.md) ([ADR-0022](docs/adr/0022-add-issue-breakdown-track.md)) |",
      "path": "AGENTS.md",
      "commit_id": "ee001f5fa79d86aa4fab570ad730862f1d0b24b6",
      "original_commit_id": "ee001f5fa79d86aa4fab570ad730862f1d0b24b6",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Correct issue-breakdown write scope in AGENTS table**\n\nThis entry says issue-breakdown is \"Read-only on `specs/`\", but the same track definition requires writing `specs/<slug>/issue-breakdown-log.md` and appending `workflow-state.md` hand-off notes. Because `AGENTS.md` is the primary cross-tool contract, this contradiction can cause operators/agents to block required writes and leave issue-breakdown runs incomplete.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T10:54:45Z",
      "updated_at": "2026-05-02T10:54:45Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176526700",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176526700"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176526700"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176526700/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 57,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176532108",
      "pull_request_review_id": 4214858319,
      "id": 3176532108,
      "node_id": "PRRC_kwDOSNUxQM69VgiM",
      "diff_hunk": "@@ -0,0 +1,140 @@\n+---\n+name: issue-breakdown\n+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-breakdown** agent.\n+\n+## Scope\n+\n+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.\n+2. `docs/issue-breakdown-track.md` — methodology doc.\n+3. `templates/tasks-template.md` — the layout you parse.\n+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.\n+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.\n+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed.\n+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != \"OPEN\"`.\n+- `git status --porcelain` — refuse if working tree is dirty.\n+\n+### Step 2 — Resolve spec lineage\n+\n+Try in order:\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface \"run `/spec:tasks` first\" and exit.\n+\n+### Step 4 — Idempotency check\n+\n+```bash\n+gh pr list --search \"in:body issue-breakdown-slice issue-<n>\" --state all --json number,headRefName,title,body\n+```\n+\n+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).\n+\n+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search \"Refs #<n>\" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.\n+\n+### Step 5 — Parse tasks.md\n+\n+Parse `specs/<slug>/tasks.md` per the spec's \"Slicing input\" section:\n+\n+- Required headings: `## Parallelisable batches`, `## Task list`.\n+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).\n+- Per-task heading: `### T-<AREA>-NNN <emoji> — <short title>`.\n+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.\n+- `🪓 may-slice` tasks override the batch grouping — split into their own slice using the `**Slice plan:**` line.\n+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).\n+\n+Refuse if any required anchor is missing. Surface the offending heading.\n+\n+### Step 6 — Render PR body and issue section\n+\n+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.\n+\n+The PR body file is the template at `templates/issue-breakdown-pr-body-template.md` with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md`.\n+\n+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place; if absent, appending the template at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.\n+\n+### Step 7 — Per-slice loop (sequential)\n+\n+For each slice in document order:\n+\n+1. Compute branch name `feat/<slug>-slice-<NN>-<short>` (truncate `<short>` so total ≤ 60 chars).\n+2. `git switch -c <branch> main`. If branch exists remotely, append `-NN` numeric suffix and retry.\n+3. `git commit --allow-empty -m \"chore(<area>): scaffold <T-<AREA>-NNN> slice\"`.\n+4. `git push -u origin <branch>`.\n+5. `gh pr create --draft --base main --head <branch> --title \"feat(<area>): <goal> (slice <NN>/<N>)\" --body-file .issue-breakdown-staging/slice-<NN>.md`.",
      "path": ".claude/agents/issue-breakdown.md",
      "commit_id": "ee001f5fa79d86aa4fab570ad730862f1d0b24b6",
      "original_commit_id": "ee001f5fa79d86aa4fab570ad730862f1d0b24b6",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "Addressed in 4e9bf98.\n\nThe agent now resolves `<integration-branch>` once in Step 1 via `git symbolic-ref --short refs/remotes/origin/HEAD` (fall back to `develop` if `origin/develop` exists, then `main`) and uses that value for `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>`. Shape-B adopters now get slices cut from and targeted at `develop` automatically.\n\nSurface: the conductor's Step 6 slice-confirm prompt now shows the resolved branch so the user can spot a Shape mismatch before any PR is opened. `docs/issue-breakdown-track.md` reworded the \"no direct writes\" constraint to reference the integration branch generally.",
      "created_at": "2026-05-02T11:00:58Z",
      "updated_at": "2026-05-02T11:00:59Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176532108",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176532108"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176532108"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176532108/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": 80,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 83,
      "side": "RIGHT",
      "in_reply_to_id": 3176526699,
      "author_association": "OWNER",
      "original_position": 83,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176532143",
      "pull_request_review_id": 4214858369,
      "id": 3176532143,
      "node_id": "PRRC_kwDOSNUxQM69Vgiv",
      "diff_hunk": "@@ -54,9 +54,10 @@ Repo = **template for spec-driven, agentic software development**. Defines workf\n | **Portfolio** *(opt-in)* | `.claude/agents/portfolio-manager.md` | P5 Express X/Y/Z cycles. Reads `specs/*/workflow-state.md`; never modifies spec artifacts. | [`docs/portfolio-track.md`](docs/portfolio-track.md) ([ADR-0009](docs/adr/0009-add-portfolio-manager-role.md)) |\n | **Project scaffolder** *(opt-in)* | `.claude/agents/project-scaffolder.md` | Source-led onboarding from collected docs/folders. State lives `scaffolding/<slug>/`. | [`docs/project-scaffolding-track.md`](docs/project-scaffolding-track.md) ([ADR-0011](docs/adr/0011-add-project-scaffolding-track.md)) |\n | **Quality assurance** *(opt-in)* | `.claude/skills/quality-assurance/SKILL.md` | ISO 9001-aligned readiness review. State lives `quality/<slug>/`. | [`docs/quality-assurance-track.md`](docs/quality-assurance-track.md) |\n+| **Issue-breakdown** *(opt-in)* | `.claude/agents/issue-breakdown.md` | Post-/spec:tasks. Decompose GitHub issue into draft PRs from `tasks.md`. Read-only on `specs/`. | [`docs/issue-breakdown-track.md`](docs/issue-breakdown-track.md) ([ADR-0022](docs/adr/0022-add-issue-breakdown-track.md)) |",
      "path": "AGENTS.md",
      "commit_id": "ee001f5fa79d86aa4fab570ad730862f1d0b24b6",
      "original_commit_id": "ee001f5fa79d86aa4fab570ad730862f1d0b24b6",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "Addressed in 4e9bf98.\n\nThe `AGENTS.md` row now reads `Post-/spec:tasks. Issue → draft PRs from tasks.md. Writes own log + hand-off line.` — accurately naming the writes (`specs/<slug>/issue-breakdown-log.md` + the dated `## Hand-off notes` line in `workflow-state.md`) instead of the misleading \"Read-only on `specs/`\". Wording trimmed to keep the always-loaded chain under the 20480-byte token-budget cap.",
      "created_at": "2026-05-02T11:01:02Z",
      "updated_at": "2026-05-02T11:01:02Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176532143",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176532143"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176532143"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176532143/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 57,
      "side": "RIGHT",
      "in_reply_to_id": 3176526700,
      "author_association": "OWNER",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176534830",
      "pull_request_review_id": 4214861985,
      "id": 3176534830,
      "node_id": "PRRC_kwDOSNUxQM69VhMu",
      "diff_hunk": "@@ -0,0 +1,146 @@\n+---\n+name: issue-breakdown\n+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-breakdown** agent.\n+\n+## Scope\n+\n+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.\n+2. `docs/issue-breakdown-track.md` — methodology doc.\n+3. `templates/tasks-template.md` — the layout you parse.\n+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.\n+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.\n+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed.\n+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != \"OPEN\"`.\n+- `git status --porcelain` — refuse if working tree is dirty.\n+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.\n+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.\n+  3. Otherwise fall back to `main`.\n+\n+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.\n+\n+### Step 2 — Resolve spec lineage\n+\n+Try in order:\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface \"run `/spec:tasks` first\" and exit.\n+\n+### Step 4 — Idempotency check\n+\n+```bash\n+gh pr list --search \"in:body issue-breakdown-slice issue-<n>\" --state all --json number,headRefName,title,body\n+```\n+\n+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).\n+\n+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search \"Refs #<n>\" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.\n+\n+### Step 5 — Parse tasks.md\n+\n+Parse `specs/<slug>/tasks.md` per the spec's \"Slicing input\" section:\n+\n+- Required headings: `## Parallelisable batches`, `## Task list`.\n+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).\n+- Per-task heading: `### T-<AREA>-NNN <emoji> — <short title>`.",
      "path": ".claude/agents/issue-breakdown.md",
      "commit_id": "4e9bf984fbeeea8c376dfe8e49b10882ad442f32",
      "original_commit_id": "4e9bf984fbeeea8c376dfe8e49b10882ad442f32",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Accept dual-emoji task headings in slice parser contract**\n\nThe parser contract here defines task headings as exactly one emoji (`### T-<AREA>-NNN <emoji> — <short title>`), but the canonical `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji for may-slice tasks. That means valid headings such as a task-type marker plus `🪓` can fail this parser contract and raise `parse-error`, blocking `/issue:breakdown` on the very tasks this track is designed to split. Please broaden the heading format to allow combined emoji markers while still detecting the may-slice flag.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T11:03:52Z",
      "updated_at": "2026-05-02T11:03:52Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176534830",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176534830"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176534830"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176534830/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 66,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 66,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176538260",
      "pull_request_review_id": 4214864556,
      "id": 3176538260,
      "node_id": "PRRC_kwDOSNUxQM69ViCU",
      "diff_hunk": "@@ -0,0 +1,146 @@\n+---\n+name: issue-breakdown\n+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-breakdown** agent.\n+\n+## Scope\n+\n+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.\n+2. `docs/issue-breakdown-track.md` — methodology doc.\n+3. `templates/tasks-template.md` — the layout you parse.\n+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.\n+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.\n+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed.\n+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != \"OPEN\"`.\n+- `git status --porcelain` — refuse if working tree is dirty.\n+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.\n+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.\n+  3. Otherwise fall back to `main`.\n+\n+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.\n+\n+### Step 2 — Resolve spec lineage\n+\n+Try in order:\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface \"run `/spec:tasks` first\" and exit.\n+\n+### Step 4 — Idempotency check\n+\n+```bash\n+gh pr list --search \"in:body issue-breakdown-slice issue-<n>\" --state all --json number,headRefName,title,body\n+```\n+\n+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).\n+\n+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search \"Refs #<n>\" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.\n+\n+### Step 5 — Parse tasks.md\n+\n+Parse `specs/<slug>/tasks.md` per the spec's \"Slicing input\" section:\n+\n+- Required headings: `## Parallelisable batches`, `## Task list`.\n+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).\n+- Per-task heading: `### T-<AREA>-NNN <emoji> — <short title>`.",
      "path": ".claude/agents/issue-breakdown.md",
      "commit_id": "4e9bf984fbeeea8c376dfe8e49b10882ad442f32",
      "original_commit_id": "4e9bf984fbeeea8c376dfe8e49b10882ad442f32",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "Addressed in bcbca6a.\n\nConfirmed against `templates/tasks-template.md` lines 21 + 30 — `🪓` is required *in addition to* the task-type emoji on may-slice tasks, so the canonical heading is e.g. `### T-AUTH-014 🔨🪓 — Password reset`.\n\nParser contract in `.claude/agents/issue-breakdown.md` Step 5 now accepts an `<emoji-block>` of one or more legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) in any order, with or without separating spaces. Regex updated to `^### (T-[A-Z0-9]+-\\d{3})\\s+([🧪🔨📐📚🚀🪓\\s]+?)\\s+— (.+)$`; the may-slice flag fires when `🪓` appears anywhere in the captured block. The same broadening landed in the design spec's \"Slicing input\" table so spec and agent agree.",
      "created_at": "2026-05-02T11:07:54Z",
      "updated_at": "2026-05-02T11:07:54Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176538260",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176538260"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176538260"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176538260/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 66,
      "side": "RIGHT",
      "in_reply_to_id": 3176534830,
      "author_association": "OWNER",
      "original_position": 66,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176540811",
      "pull_request_review_id": 4214866517,
      "id": 3176540811,
      "node_id": "PRRC_kwDOSNUxQM69ViqL",
      "diff_hunk": "@@ -0,0 +1,19 @@\n+---\n+description: Decompose a GitHub issue into independent draft PRs from tasks.md. Runs the issue-breakdown conductor.\n+argument-hint: <issue-number>\n+allowed-tools: [Read, Edit, Write, Bash, Grep, Glob]",
      "path": ".claude/commands/issue/breakdown.md",
      "commit_id": "bcbca6a8b02743e4ecd8b34d211d74bfe6e371be",
      "original_commit_id": "bcbca6a8b02743e4ecd8b34d211d74bfe6e371be",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Add Agent tool to /issue:breakdown command**\n\nThe command frontmatter omits `Agent` from `allowed-tools`, but this command is explicitly an entry point for the `issue-breakdown` conductor, and that conductor requires dispatching the `issue-breakdown` specialist subagent in Step 2 of `.claude/skills/issue-breakdown/SKILL.md`. In environments that enforce `allowed-tools`, `/issue:breakdown` cannot perform its core workflow (or will be forced to violate the documented conductor/subagent boundary), so the track is effectively broken for normal use.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T11:11:01Z",
      "updated_at": "2026-05-02T11:11:01Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176540811",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176540811"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176540811"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176540811/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 4,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176542676",
      "pull_request_review_id": 4214867900,
      "id": 3176542676,
      "node_id": "PRRC_kwDOSNUxQM69VjHU",
      "diff_hunk": "@@ -0,0 +1,19 @@\n+---\n+description: Decompose a GitHub issue into independent draft PRs from tasks.md. Runs the issue-breakdown conductor.\n+argument-hint: <issue-number>\n+allowed-tools: [Read, Edit, Write, Bash, Grep, Glob]",
      "path": ".claude/commands/issue/breakdown.md",
      "commit_id": "bcbca6a8b02743e4ecd8b34d211d74bfe6e371be",
      "original_commit_id": "bcbca6a8b02743e4ecd8b34d211d74bfe6e371be",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "Addressed in 8252e87.\n\n`/issue:breakdown` is the entry point for the `issue-breakdown` conductor (`.claude/skills/issue-breakdown/SKILL.md`), which dispatches the `issue-breakdown` specialist subagent in Step 2. `allowed-tools` is now `[Agent, Read, Edit, Write, Bash, Grep, Glob]`, in line with every sibling conductor-dispatch command in the repo (verified against `spec/idea`, `spec/design`, `spec/tasks`, `spec/specify`, `spec/review`, `spec/test`, `spec/implement`, `spec/release`, `spec/retro`, all four `discovery/*` flows, all four `sales/*` dispatch commands, all four `portfolio/*` cycles, and all four `roadmap/*` commands).",
      "created_at": "2026-05-02T11:13:05Z",
      "updated_at": "2026-05-02T11:13:05Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176542676",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176542676"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176542676"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176542676/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": null,
      "start_side": null,
      "line": null,
      "original_line": 4,
      "side": "RIGHT",
      "in_reply_to_id": 3176540811,
      "author_association": "OWNER",
      "original_position": 4,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176546228",
      "pull_request_review_id": 4214870903,
      "id": 3176546228,
      "node_id": "PRRC_kwDOSNUxQM69Vj-0",
      "diff_hunk": "@@ -0,0 +1,146 @@\n+---\n+name: issue-breakdown\n+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-breakdown** agent.\n+\n+## Scope\n+\n+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.\n+2. `docs/issue-breakdown-track.md` — methodology doc.\n+3. `templates/tasks-template.md` — the layout you parse.\n+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.\n+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.\n+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed.\n+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != \"OPEN\"`.\n+- `git status --porcelain` — refuse if working tree is dirty.\n+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.\n+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.\n+  3. Otherwise fall back to `main`.\n+\n+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.\n+\n+### Step 2 — Resolve spec lineage\n+\n+Try in order:\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface \"run `/spec:tasks` first\" and exit.\n+\n+### Step 4 — Idempotency check\n+\n+```bash\n+gh pr list --search \"in:body issue-breakdown-slice issue-<n>\" --state all --json number,headRefName,title,body\n+```\n+\n+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).\n+\n+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search \"Refs #<n>\" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.\n+\n+### Step 5 — Parse tasks.md\n+\n+Parse `specs/<slug>/tasks.md` per the spec's \"Slicing input\" section:\n+\n+- Required headings: `## Parallelisable batches`, `## Task list`.\n+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).\n+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\\d{3})\\s+([🧪🔨📐📚🚀🪓\\s]+?)\\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.\n+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.\n+- `🪓 may-slice` flag is present when the captured `<emoji-block>` contains `🪓` (anywhere in the run); such tasks override the batch grouping and split into their own slice using the `**Slice plan:**` line. Tasks without `🪓` are batched per `## Parallelisable batches`.\n+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).\n+\n+Refuse if any required anchor is missing. Surface the offending heading.\n+\n+### Step 6 — Render PR body and issue section\n+\n+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.\n+\n+The PR body file is the template at `templates/issue-breakdown-pr-body-template.md` with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md`.\n+\n+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place; if absent, appending the template at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.",
      "path": ".claude/agents/issue-breakdown.md",
      "commit_id": "8252e879607acd7ab8d87a474e9e467c956d696d",
      "original_commit_id": "8252e879607acd7ab8d87a474e9e467c956d696d",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P2 Badge](https://img.shields.io/badge/P2-yellow?style=flat)</sub></sub>  Strip template frontmatter before writing GitHub bodies**\n\nStep 6 says to use `templates/issue-breakdown-pr-body-template.md` and append the issue-section template directly, but both templates now start with YAML frontmatter (`--- ... ---`). If those files are consumed verbatim, every generated draft PR body and parent issue update will include raw metadata blocks, which is user-visible noise and can interfere with deterministic sentinel updates across reruns. The renderer should remove template frontmatter (or extract only the Markdown body) before writing `.issue-breakdown-staging/*.md`.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T11:17:04Z",
      "updated_at": "2026-05-02T11:17:04Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176546228",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176546228"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176546228"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176546228/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": 77,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 79,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 79,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176549537",
      "pull_request_review_id": 4214873287,
      "id": 3176549537,
      "node_id": "PRRC_kwDOSNUxQM69Vkyh",
      "diff_hunk": "@@ -0,0 +1,146 @@\n+---\n+name: issue-breakdown\n+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-breakdown** agent.\n+\n+## Scope\n+\n+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.\n+2. `docs/issue-breakdown-track.md` — methodology doc.\n+3. `templates/tasks-template.md` — the layout you parse.\n+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.\n+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.\n+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed.\n+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != \"OPEN\"`.\n+- `git status --porcelain` — refuse if working tree is dirty.\n+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.\n+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.\n+  3. Otherwise fall back to `main`.\n+\n+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.\n+\n+### Step 2 — Resolve spec lineage\n+\n+Try in order:\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface \"run `/spec:tasks` first\" and exit.\n+\n+### Step 4 — Idempotency check\n+\n+```bash\n+gh pr list --search \"in:body issue-breakdown-slice issue-<n>\" --state all --json number,headRefName,title,body\n+```\n+\n+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).\n+\n+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search \"Refs #<n>\" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.\n+\n+### Step 5 — Parse tasks.md\n+\n+Parse `specs/<slug>/tasks.md` per the spec's \"Slicing input\" section:\n+\n+- Required headings: `## Parallelisable batches`, `## Task list`.\n+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).\n+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\\d{3})\\s+([🧪🔨📐📚🚀🪓\\s]+?)\\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.\n+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.\n+- `🪓 may-slice` flag is present when the captured `<emoji-block>` contains `🪓` (anywhere in the run); such tasks override the batch grouping and split into their own slice using the `**Slice plan:**` line. Tasks without `🪓` are batched per `## Parallelisable batches`.\n+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).\n+\n+Refuse if any required anchor is missing. Surface the offending heading.\n+\n+### Step 6 — Render PR body and issue section\n+\n+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.\n+\n+The PR body file is the template at `templates/issue-breakdown-pr-body-template.md` with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md`.\n+\n+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place; if absent, appending the template at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.",
      "path": ".claude/agents/issue-breakdown.md",
      "commit_id": "8252e879607acd7ab8d87a474e9e467c956d696d",
      "original_commit_id": "8252e879607acd7ab8d87a474e9e467c956d696d",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "Addressed in dbfca99 (continuing past the soft cap on maintainer instruction).\n\n`.claude/agents/issue-breakdown.md` Step 6 now requires the renderer to strip the leading `---\\n…\\n---\\n` frontmatter block from `templates/issue-breakdown-pr-body-template.md` and `templates/issue-breakdown-issue-section.md` before any placeholder substitution. Reasoning included in the agent comment: leaking the metadata block both pollutes user-visible content *and* shifts byte offsets that the `<!-- BEGIN issue-breakdown:<slug> --> … <!-- END issue-breakdown:<slug> -->` sentinel matcher relies on for deterministic re-runs. The `.github/PULL_REQUEST_TEMPLATE.md` concatenation step is unaffected (that file carries no frontmatter).",
      "created_at": "2026-05-02T11:20:42Z",
      "updated_at": "2026-05-02T11:20:42Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176549537",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176549537"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176549537"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176549537/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": 77,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 79,
      "side": "RIGHT",
      "in_reply_to_id": 3176546228,
      "author_association": "OWNER",
      "original_position": 79,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176554287",
      "pull_request_review_id": 4214876719,
      "id": 3176554287,
      "node_id": "PRRC_kwDOSNUxQM69Vl8v",
      "diff_hunk": "@@ -0,0 +1,148 @@\n+---\n+name: issue-breakdown\n+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-breakdown** agent.\n+\n+## Scope\n+\n+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.\n+2. `docs/issue-breakdown-track.md` — methodology doc.\n+3. `templates/tasks-template.md` — the layout you parse.\n+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.\n+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.\n+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed.\n+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != \"OPEN\"`.\n+- `git status --porcelain` — refuse if working tree is dirty.\n+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.\n+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.\n+  3. Otherwise fall back to `main`.\n+\n+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.\n+\n+### Step 2 — Resolve spec lineage\n+\n+Try in order:\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface \"run `/spec:tasks` first\" and exit.\n+\n+### Step 4 — Idempotency check\n+\n+```bash\n+gh pr list --search \"in:body issue-breakdown-slice issue-<n>\" --state all --json number,headRefName,title,body\n+```\n+\n+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).\n+\n+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search \"Refs #<n>\" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.\n+\n+### Step 5 — Parse tasks.md\n+\n+Parse `specs/<slug>/tasks.md` per the spec's \"Slicing input\" section:\n+\n+- Required headings: `## Parallelisable batches`, `## Task list`.\n+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).\n+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\\d{3})\\s+([🧪🔨📐📚🚀🪓\\s]+?)\\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.",
      "path": ".claude/agents/issue-breakdown.md",
      "commit_id": "194eb11b2e581101d6327a56a72267312bd89da2",
      "original_commit_id": "dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Relax tasks.md parser to support existing completed features**\n\nThe parser contract here requires `## Task list`, `## Parallelisable batches`, and emoji-formatted task headings, but every currently `tasks.md: complete` feature in this repo uses the legacy format (for example `specs/version-0-6-plan/tasks.md` has `### T-V06-001 - ...` and no `## Task list` heading). In practice, `/issue:breakdown` will immediately return `parse-error` for existing post-`/spec:tasks` issues, so the new track cannot operate on the repository’s current completed features without rerunning and rewriting tasks artifacts first.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T11:26:12Z",
      "updated_at": "2026-05-02T11:26:12Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554287",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176554287"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554287"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176554287/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": 64,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 66,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 66,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176554288",
      "pull_request_review_id": 4214876719,
      "id": 3176554288,
      "node_id": "PRRC_kwDOSNUxQM69Vl8w",
      "diff_hunk": "@@ -0,0 +1,148 @@\n+---\n+name: issue-breakdown\n+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-breakdown** agent.\n+\n+## Scope\n+\n+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.\n+2. `docs/issue-breakdown-track.md` — methodology doc.\n+3. `templates/tasks-template.md` — the layout you parse.\n+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.\n+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.\n+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed.\n+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != \"OPEN\"`.\n+- `git status --porcelain` — refuse if working tree is dirty.\n+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.\n+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.\n+  3. Otherwise fall back to `main`.\n+\n+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.\n+\n+### Step 2 — Resolve spec lineage\n+\n+Try in order:\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface \"run `/spec:tasks` first\" and exit.\n+\n+### Step 4 — Idempotency check\n+\n+```bash\n+gh pr list --search \"in:body issue-breakdown-slice issue-<n>\" --state all --json number,headRefName,title,body\n+```\n+\n+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).\n+\n+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search \"Refs #<n>\" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.\n+\n+### Step 5 — Parse tasks.md\n+\n+Parse `specs/<slug>/tasks.md` per the spec's \"Slicing input\" section:\n+\n+- Required headings: `## Parallelisable batches`, `## Task list`.\n+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).\n+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\\d{3})\\s+([🧪🔨📐📚🚀🪓\\s]+?)\\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.\n+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.\n+- `🪓 may-slice` flag is present when the captured `<emoji-block>` contains `🪓` (anywhere in the run); such tasks override the batch grouping and split into their own slice using the `**Slice plan:**` line. Tasks without `🪓` are batched per `## Parallelisable batches`.\n+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).\n+\n+Refuse if any required anchor is missing. Surface the offending heading.\n+\n+### Step 6 — Render PR body and issue section\n+\n+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.\n+\n+**Strip template frontmatter first.** Both `templates/issue-breakdown-pr-body-template.md` and `templates/issue-breakdown-issue-section.md` carry a leading YAML frontmatter block (`---\\n…\\n---\\n`) required by `scripts/check-frontmatter.ts`. Before any placeholder substitution, peel off that block so it never reaches a PR body or issue update — leaking template metadata is user-visible noise *and* breaks the deterministic `<!-- BEGIN issue-breakdown:<slug> --> … <!-- END issue-breakdown:<slug> -->` sentinel matching on re-runs (an injected frontmatter block shifts the byte offsets the next render compares against). Concretely: read the template, drop everything from the first line up to and including the second `---` line on a line by itself, then operate on the remaining body.\n+\n+The PR body file is the frontmatter-stripped template body with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md` (which has no frontmatter to strip).\n+\n+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place with the frontmatter-stripped issue-section template body; if absent, appending that frontmatter-stripped body at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.\n+\n+### Step 7 — Per-slice loop (sequential)\n+\n+For each slice in document order:\n+\n+1. Compute branch name `feat/<slug>-slice-<NN>-<short>` (truncate `<short>` so total ≤ 60 chars).\n+2. `git switch -c <branch> <integration-branch>` (the value resolved in Step 1 — `main` in Shape A, `develop` in Shape B). If the branch exists remotely, append `-NN` numeric suffix and retry.\n+3. `git commit --allow-empty -m \"chore(<area>): scaffold <T-<AREA>-NNN> slice\"`.\n+4. `git push -u origin <branch>`.\n+5. `gh pr create --draft --base <integration-branch> --head <branch> --title \"feat(<area>): <goal> (slice <NN>/<N>)\" --body-file .issue-breakdown-staging/slice-<NN>.md`.\n+6. Capture the PR number; record into the run log.\n+7. `git switch <integration-branch>` before the next iteration so each slice branches off the integration branch.\n+\n+If any step fails, abort the run. Partial state is recoverable on re-run via the idempotency check.\n+\n+### Step 8 — Update parent issue body\n+\n+```bash\n+gh issue edit <n> --body-file .issue-breakdown-staging/issue-body.md\n+```\n+\n+### Step 9 — Audit log\n+\n+Append to `specs/<slug>/issue-breakdown-log.md` (create if absent — no frontmatter required):\n+\n+```markdown\n+## <YYYY-MM-DD HH:MM> — issue #<n>, run #<run-id>\n+\n+Opened slices:\n+- slice 01 — feat/<slug>-slice-01-... → PR #<x>\n+- slice 02 — feat/<slug>-slice-02-... → PR #<y>\n+\n+Skipped (prior run): none / [list]\n+Aborted: none / [list with reason]\n+```\n+\n+### Step 10 — Hand-off note\n+\n+Append one dated line to the `## Hand-off notes` free-form section of `specs/<slug>/workflow-state.md`:\n+\n+```text\n+2026-05-02 (issue-breakdown): opened N draft PRs for issue #<n> (#<x>-#<y>).\n+```\n+\n+### Step 11 — Cleanup\n+\n+`rm -rf .issue-breakdown-staging/` at end of run.",
      "path": ".claude/agents/issue-breakdown.md",
      "commit_id": "194eb11b2e581101d6327a56a72267312bd89da2",
      "original_commit_id": "dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f",
      "user": {
        "login": "chatgpt-codex-connector[bot]",
        "id": 199175422,
        "node_id": "BOT_kgDOC98s_g",
        "avatar_url": "https://avatars.githubusercontent.com/in/1144995?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D",
        "html_url": "https://github.com/apps/chatgpt-codex-connector",
        "followers_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/chatgpt-codex-connector%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "**<sub><sub>![P1 Badge](https://img.shields.io/badge/P1-orange?style=flat)</sub></sub>  Persist audit/workflow edits before cleanup**\n\nThis flow appends to tracked files (`specs/<slug>/issue-breakdown-log.md` and `workflow-state.md`) but then immediately cleans up and exits without any commit/push step for those edits. After a successful run, the working tree stays dirty (which conflicts with Step 1’s `git status --porcelain` clean-tree gate on reruns) and the audit trail can be lost unless the operator performs undocumented manual git actions.\n\nUseful? React with 👍 / 👎.",
      "created_at": "2026-05-02T11:26:12Z",
      "updated_at": "2026-05-02T11:26:12Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554288",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176554288"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176554288"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176554288/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": 126,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 128,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 128,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176573551",
      "pull_request_review_id": 4214896908,
      "id": 3176573551,
      "node_id": "PRRC_kwDOSNUxQM69Vqpv",
      "diff_hunk": "@@ -0,0 +1,148 @@\n+---\n+name: issue-breakdown\n+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-breakdown** agent.\n+\n+## Scope\n+\n+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.\n+2. `docs/issue-breakdown-track.md` — methodology doc.\n+3. `templates/tasks-template.md` — the layout you parse.\n+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.\n+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.\n+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed.\n+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != \"OPEN\"`.\n+- `git status --porcelain` — refuse if working tree is dirty.\n+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.\n+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.\n+  3. Otherwise fall back to `main`.\n+\n+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.\n+\n+### Step 2 — Resolve spec lineage\n+\n+Try in order:\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface \"run `/spec:tasks` first\" and exit.\n+\n+### Step 4 — Idempotency check\n+\n+```bash\n+gh pr list --search \"in:body issue-breakdown-slice issue-<n>\" --state all --json number,headRefName,title,body\n+```\n+\n+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).\n+\n+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search \"Refs #<n>\" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.\n+\n+### Step 5 — Parse tasks.md\n+\n+Parse `specs/<slug>/tasks.md` per the spec's \"Slicing input\" section:\n+\n+- Required headings: `## Parallelisable batches`, `## Task list`.\n+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).\n+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\\d{3})\\s+([🧪🔨📐📚🚀🪓\\s]+?)\\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.",
      "path": ".claude/agents/issue-breakdown.md",
      "commit_id": "194eb11b2e581101d6327a56a72267312bd89da2",
      "original_commit_id": "dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "Addressed in 49eed00 (maintainer-directed continuation past the 3-round soft cap).\n\n`.claude/agents/issue-breakdown.md` Step 5 + the design spec's \"Slicing input\" table now require **only** a file with at least one `### T-<AREA>-NNN …` heading and a `**Description:**` bullet under it. Every other anchor is optional with a documented synthesised default:\n\n- `## Task list` absent → every `### T-…` heading in the file is a task.\n- `## Parallelisable batches` absent → synthesise a single batch containing every task in document order (one PR). Surface the synthesis at Step 6 confirm so the user can spot it before opening anything.\n- `## Quality gate` absent → use the default DoD shipped in `templates/issue-breakdown-pr-body-template.md`.\n- Per-task `**Definition of done:**` / `**Depends on:**` / `**Satisfies:**` absent → graceful fallbacks (no per-task DoD aggregation, no batch-independence cross-check, no spec-lineage line).\n\nHeading regex relaxed to accept either em-dash (`—`) or ASCII hyphen-with-spaces (`-`) and an optional emoji-block: `^### (T-[A-Z0-9]+-\\d{3})(?:\\s+([🧪🔨📐📚🚀🪓\\s]+?))?\\s+[—-]\\s+(.+)$`. Verified against `specs/version-0-6-plan/tasks.md` (legacy shape) and `templates/tasks-template.md` (canonical shape) — both now parse.",
      "created_at": "2026-05-02T11:43:20Z",
      "updated_at": "2026-05-02T11:43:20Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176573551",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176573551"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176573551"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176573551/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": 64,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 66,
      "side": "RIGHT",
      "in_reply_to_id": 3176554287,
      "author_association": "OWNER",
      "original_position": 66,
      "position": 1,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176573624",
      "pull_request_review_id": 4214896982,
      "id": 3176573624,
      "node_id": "PRRC_kwDOSNUxQM69Vqq4",
      "diff_hunk": "@@ -0,0 +1,148 @@\n+---\n+name: issue-breakdown\n+description: Use for the issue-breakdown track. Decomposes a GitHub issue + completed tasks.md into vertical-slice draft PRs. Reads specs/<slug>/, edits the parent issue body, opens draft PRs via gh. Does not modify code, requirements, or design artifacts.\n+tools: [Read, Edit, Write, Bash, Grep, Glob]\n+model: sonnet\n+color: cyan\n+---\n+\n+You are the **issue-breakdown** agent.\n+\n+## Scope\n+\n+You produce N draft PRs from a single GitHub issue whose feature has reached `/spec:tasks`. You read everything under `specs/<slug>/`, you edit only your own audit log + the parent issue body via `gh`, and you append a one-line hand-off note to `specs/<slug>/workflow-state.md`. You do **not** modify `requirements.md`, `design.md`, `spec.md`, `tasks.md`, code, or any other agent's artifacts.\n+\n+## Read first\n+\n+1. `docs/superpowers/specs/2026-05-02-issue-breakdown-design.md` — the source-of-truth spec.\n+2. `docs/issue-breakdown-track.md` — methodology doc.\n+3. `templates/tasks-template.md` — the layout you parse.\n+4. `templates/issue-breakdown-pr-body-template.md` — the body you render per PR.\n+5. `templates/issue-breakdown-issue-section.md` — the block you inject into the parent issue.\n+6. The active feature's `specs/<slug>/workflow-state.md` (confirm `tasks.md` status is `complete`) and `specs/<slug>/tasks.md`.\n+\n+## Procedure\n+\n+### Step 1 — Pre-flight\n+\n+- `gh auth status` must succeed.\n+- `gh issue view <n> --json number,title,body,labels,state,url` — refuse if `state != \"OPEN\"`.\n+- `git status --porcelain` — refuse if working tree is dirty.\n+- **Detect the integration branch** (`<integration-branch>`) — the repo supports both Shape A (`main`) and Shape B (`develop`); see `docs/branching.md`. Resolve once per run, in order:\n+  1. `git symbolic-ref --short refs/remotes/origin/HEAD` (strip the `origin/` prefix). This is the remote's default branch as advertised by `gh repo set-default` / `git remote set-head origin --auto`.\n+  2. If unset, prefer `develop` when `git show-ref --verify --quiet refs/remotes/origin/develop` succeeds.\n+  3. Otherwise fall back to `main`.\n+\n+  Use the resolved value for every subsequent `git switch`, `git switch -c <branch> <integration-branch>`, and `gh pr create --base <integration-branch>` invocation. Surface the resolved branch to the conductor in the slice-confirm payload so the user sees which branch slices will target before any PR is opened.\n+\n+### Step 2 — Resolve spec lineage\n+\n+Try in order:\n+\n+1. Scan issue body for the first `specs/<slug>/` link. If found, use that slug.\n+2. Else scan issue labels for `spec:<slug>`. If found, use that slug.\n+3. Else surface to the conductor: list every `specs/*/workflow-state.md` whose `tasks.md` artifact status is `complete`, and ask the user to pick.\n+\n+### Step 3 — Verify gate\n+\n+Read `specs/<slug>/workflow-state.md`. Hard-stop if `tasks.md` is not `complete`. Surface \"run `/spec:tasks` first\" and exit.\n+\n+### Step 4 — Idempotency check\n+\n+```bash\n+gh pr list --search \"in:body issue-breakdown-slice issue-<n>\" --state all --json number,headRefName,title,body\n+```\n+\n+Search returns PRs whose body contains the slice-tag HTML comment. If any results, surface to the conductor for resume / re-plan / abort. The conductor calls back with the user's choice; default to *resume* (skip slices whose tag is already on a PR).\n+\n+If `gh search` proves unreliable for the literal tag, fall back: `gh pr list --search \"Refs #<n>\" --state all --json number,body,headRefName`, then grep each body for the exact slice-tag.\n+\n+### Step 5 — Parse tasks.md\n+\n+Parse `specs/<slug>/tasks.md` per the spec's \"Slicing input\" section:\n+\n+- Required headings: `## Parallelisable batches`, `## Task list`.\n+- Per-batch line: `- **Batch N:** T-<AREA>-NNN, T-<AREA>-NNN, …`. One slice per batch (zero-padded ordinal).\n+- Per-task heading: `### T-<AREA>-NNN <emoji-block> — <short title>`. The `<emoji-block>` is one or more of the legend emojis (`🧪 🔨 📐 📚 🚀 🪓`) — `templates/tasks-template.md` requires `🪓` to be added *in addition to* the task-type emoji on may-slice tasks (e.g. `### T-AUTH-014 🔨🪓 — Password reset`), so the parser must accept the full set in any order, with or without separating spaces. Use a regex along the lines of `^### (T-[A-Z0-9]+-\\d{3})\\s+([🧪🔨📐📚🚀🪓\\s]+?)\\s+— (.+)$` and post-process the captured `<emoji-block>` to detect the may-slice flag.\n+- Per-task fields: `**Description:**`, `**Definition of done:**`, `**Depends on:**`.\n+- `🪓 may-slice` flag is present when the captured `<emoji-block>` contains `🪓` (anywhere in the run); such tasks override the batch grouping and split into their own slice using the `**Slice plan:**` line. Tasks without `🪓` are batched per `## Parallelisable batches`.\n+- Final gate: `## Quality gate` (copied verbatim into each PR's DoD block).\n+\n+Refuse if any required anchor is missing. Surface the offending heading.\n+\n+### Step 6 — Render PR body and issue section\n+\n+Stage rendered body files under `<repo-root>/.issue-breakdown-staging/` (gitignored). One file per slice plus one for the issue body.\n+\n+**Strip template frontmatter first.** Both `templates/issue-breakdown-pr-body-template.md` and `templates/issue-breakdown-issue-section.md` carry a leading YAML frontmatter block (`---\\n…\\n---\\n`) required by `scripts/check-frontmatter.ts`. Before any placeholder substitution, peel off that block so it never reaches a PR body or issue update — leaking template metadata is user-visible noise *and* breaks the deterministic `<!-- BEGIN issue-breakdown:<slug> --> … <!-- END issue-breakdown:<slug> -->` sentinel matching on re-runs (an injected frontmatter block shifts the byte offsets the next render compares against). Concretely: read the template, drop everything from the first line up to and including the second `---` line on a line by itself, then operate on the remaining body.\n+\n+The PR body file is the frontmatter-stripped template body with placeholders substituted, then concatenated with the verbatim contents of `.github/PULL_REQUEST_TEMPLATE.md` (which has no frontmatter to strip).\n+\n+The issue body is rendered by reading the current issue body, finding the `<!-- BEGIN issue-breakdown:<slug> -->` … `<!-- END issue-breakdown:<slug> -->` block (if present), replacing its contents in-place with the frontmatter-stripped issue-section template body; if absent, appending that frontmatter-stripped body at the end. **Refuse** if a prior run is detected (slice-tag PRs exist) but the sentinel block is missing — surface the inconsistency.\n+\n+### Step 7 — Per-slice loop (sequential)\n+\n+For each slice in document order:\n+\n+1. Compute branch name `feat/<slug>-slice-<NN>-<short>` (truncate `<short>` so total ≤ 60 chars).\n+2. `git switch -c <branch> <integration-branch>` (the value resolved in Step 1 — `main` in Shape A, `develop` in Shape B). If the branch exists remotely, append `-NN` numeric suffix and retry.\n+3. `git commit --allow-empty -m \"chore(<area>): scaffold <T-<AREA>-NNN> slice\"`.\n+4. `git push -u origin <branch>`.\n+5. `gh pr create --draft --base <integration-branch> --head <branch> --title \"feat(<area>): <goal> (slice <NN>/<N>)\" --body-file .issue-breakdown-staging/slice-<NN>.md`.\n+6. Capture the PR number; record into the run log.\n+7. `git switch <integration-branch>` before the next iteration so each slice branches off the integration branch.\n+\n+If any step fails, abort the run. Partial state is recoverable on re-run via the idempotency check.\n+\n+### Step 8 — Update parent issue body\n+\n+```bash\n+gh issue edit <n> --body-file .issue-breakdown-staging/issue-body.md\n+```\n+\n+### Step 9 — Audit log\n+\n+Append to `specs/<slug>/issue-breakdown-log.md` (create if absent — no frontmatter required):\n+\n+```markdown\n+## <YYYY-MM-DD HH:MM> — issue #<n>, run #<run-id>\n+\n+Opened slices:\n+- slice 01 — feat/<slug>-slice-01-... → PR #<x>\n+- slice 02 — feat/<slug>-slice-02-... → PR #<y>\n+\n+Skipped (prior run): none / [list]\n+Aborted: none / [list with reason]\n+```\n+\n+### Step 10 — Hand-off note\n+\n+Append one dated line to the `## Hand-off notes` free-form section of `specs/<slug>/workflow-state.md`:\n+\n+```text\n+2026-05-02 (issue-breakdown): opened N draft PRs for issue #<n> (#<x>-#<y>).\n+```\n+\n+### Step 11 — Cleanup\n+\n+`rm -rf .issue-breakdown-staging/` at end of run.",
      "path": ".claude/agents/issue-breakdown.md",
      "commit_id": "194eb11b2e581101d6327a56a72267312bd89da2",
      "original_commit_id": "dbfca99fc26bcbf08109a66ed35ee7ccbf386c5f",
      "user": {
        "login": "Luis85",
        "id": 3923861,
        "node_id": "MDQ6VXNlcjM5MjM4NjE=",
        "avatar_url": "https://avatars.githubusercontent.com/u/3923861?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/Luis85",
        "html_url": "https://github.com/Luis85",
        "followers_url": "https://api.github.com/users/Luis85/followers",
        "following_url": "https://api.github.com/users/Luis85/following{/other_user}",
        "gists_url": "https://api.github.com/users/Luis85/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/Luis85/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/Luis85/subscriptions",
        "organizations_url": "https://api.github.com/users/Luis85/orgs",
        "repos_url": "https://api.github.com/users/Luis85/repos",
        "events_url": "https://api.github.com/users/Luis85/events{/privacy}",
        "received_events_url": "https://api.github.com/users/Luis85/received_events",
        "type": "User",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "Addressed in 49eed00 (maintainer-directed continuation past the 3-round soft cap).\n\nNew Step 10.5 in `.claude/agents/issue-breakdown.md` cuts a `chore/issue-breakdown-audit-issue-<n>-<runid>` branch from the integration branch, stages and commits the two appends (`specs/<slug>/issue-breakdown-log.md` and `specs/<slug>/workflow-state.md`), pushes, and opens a non-draft `chore(issue-breakdown): record run for issue #<n>` PR. Working tree is clean for the next run; Step 1's `git status --porcelain` gate no longer trips on the prior run's audit trail.\n\nThe `.claude/settings.json` deny rules on `main` / `develop` are honoured — the housekeeping branch uses the `chore/` prefix, which the default permissions allow. If the push is denied for some other reason (operator running against a repo with stricter `chore/*` policy), the agent surfaces the failure with the local commit SHA so the audit trail can be rescued manually rather than silently swallowed. Conductor skill, methodology doc, and design spec all updated to reference Step 10.5 in their flow diagrams and outputs sections.",
      "created_at": "2026-05-02T11:43:24Z",
      "updated_at": "2026-05-02T11:43:25Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176573624",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176573624"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/184#discussion_r3176573624"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/184"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3176573624/reactions",
        "total_count": 0,
        "+1": 0,
        "-1": 0,
        "laugh": 0,
        "hooray": 0,
        "confused": 0,
        "heart": 0,
        "rocket": 0,
        "eyes": 0
      },
      "start_line": null,
      "original_start_line": 126,
      "start_side": "RIGHT",
      "line": null,
      "original_line": 128,
      "side": "RIGHT",
      "in_reply_to_id": 3176554288,
      "author_association": "OWNER",
      "original_position": 128,
      "position": 1,
      "subject_type": "line"
    }
  ]
}
```

</details>
