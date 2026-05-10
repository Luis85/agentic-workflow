---
name: tackle-issue
description: Conductor for the issue-tackle workflow. Triage a GitHub issue or PR, scan for open tasks, propose a resolution plan, create an isolated worktree, guide execution through the appropriate workflow stages, and open a PR. Triggers when the user says "tackle issue #N", "resolve issue #N", "work on issue #N", "fix issue #N", "tackle PR #N", or "resolve PR #N", or invokes /issue:tackle <N>.
argument-hint: <issue-or-pr-number>
---

# Issue-tackle conductor

Triage a GitHub issue or PR, find open work, and guide it to a shipped PR.

Shared rules (gating, escalation, inputs gate, conductor constraints): `.claude/skills/_shared/conductor-pattern.md`.

## Triggers

Natural language (auto-trigger):
- "tackle issue #N" / "resolve issue #N" / "work on issue #N"
- "fix issue #N" / "handle issue #N"
- "tackle PR #N" / "resolve PR #N" / "work on PR #N"

Explicit: `/issue:tackle <N>` where N is an issue or PR number.

## Pre-flight

1. Run `gh auth status`. If it fails, surface to user and exit.
2. Determine target type: issue or PR.
3. **Check worktree idempotency.** If `.worktrees/issue-<N>-*` already exists, tell the user that a prior tackle run is in flight — do not clobber. Surface the existing worktree path and branch name instead.

## Step 1 — Inputs gate

List `inputs/` non-recursively. If any items exist, surface them in a single `AskUserQuestion` (multi-select): "I see N items in `inputs/`. Which are relevant for this issue?" If empty, print one line and proceed.

## Step 2 — Gather issue/PR data

Check two sources in order:

**Source 1 — local issue mirror (always check first):**

Glob `issues/<N>-*.md`. This repository keeps a canonical local mirror of every issue (per [ADR-0031](../../../../docs/adr/0031-adopt-issues-folder-for-canonical-issue-tracking.md)). If found:
- Read the file's YAML frontmatter: `spec_slug`, `roadmap_status`, `stage`, `title`, `labels`, `url`.
- The `spec_slug` field, if present, directly names the linked `specs/<slug>/` folder — use it to skip spec-discovery guesswork in Step 4.
- Note any divergence between `roadmap_status` in the local file and `state` from GitHub (a drift signal).

If not found, note that no local mirror exists for this issue. After the tackle completes, the user may want to create one via `/spec:start` or `npm run sync:issues`.

**Source 2 — GitHub API:**

For issues:
```bash
gh issue view <N> --json number,title,body,labels,state,url,assignees,milestone,comments
```

For PRs:
```bash
gh pr view <N> --json number,title,body,labels,state,url,baseRefName,headRefName,comments,reviews,author,isCrossRepository,headRepositoryOwner
```

Merge both sources — local frontmatter wins for `spec_slug` and `roadmap_status`; GitHub wins for `body`, `labels`, `assignees`, `state`, and `comments`.

If `state == "CLOSED"` (issue) or `state == "MERGED"` or `state == "CLOSED"` (PR), warn the user and ask whether to proceed anyway via `AskUserQuestion`. If the user declines, exit.

## Step 2b — Check for open review threads (PRs only)

Skip this step for issues.

Use GraphQL to get the actual thread-level `isResolved` state — REST review-comment endpoints do not expose it:
```bash
gh api graphql \
  -f owner="$(gh repo view --json owner --jq '.owner.login')" \
  -f repo="$(gh repo view --json name --jq '.name')" \
  -F number=<N> \
  -f query='query($owner:String!,$repo:String!,$number:Int!,$endCursor:String){repository(owner:$owner,name:$repo){pullRequest(number:$number){reviewThreads(first:100,after:$endCursor){pageInfo{hasNextPage endCursor}nodes{isResolved path line comments(first:1){nodes{body author{login}}}}}}}}' \
  --jq '.data.repository.pullRequest.reviewThreads | {pageInfo, unresolved: [.nodes[] | select(.isResolved == false) | {path, line, body: .comments.nodes[0].body[:120], author: .comments.nodes[0].author.login}]}'
```

Output includes `pageInfo` (for pagination) and `unresolved` (matched threads). `isResolved == false` is the true GitHub resolution state regardless of whether a reply was posted.

If `.pageInfo.hasNextPage`, re-run with `-F endCursor=<endCursor>`; merge `.unresolved`.

If any unresolved findings exist:
- Count them and print: "N unresolved review comment(s) on PR #<N>."
- List each: file path, line (if available), first 120 chars of the comment body.
- Include this as a field in the triage summary (**Open reviews:** N comments).
- In Step 5, surface a `Review-fix path` option: "Address N open review comment(s) via `/review-fix`" — place this as the first option when open reviews are the primary work to be done.

## Step 3 — Triage

Classify the target based on labels, title, and body. Produce a one-paragraph triage summary covering:

| Field | What to assess |
|---|---|
| **Type** | `bug`, `feature`, `enhancement`, `docs`, `chore`, `question`, `security`, `performance` |
| **Priority** | `critical`, `high`, `normal`, `low` — derive from `priority:*` labels or severity signals in body |
| **Scope** | Narrow (one file / one function) vs. broad (cross-cutting, new surface, new API) |
| **Clarity** | Is the expected behaviour defined? Is a reproducer present (for bugs)? |
| **Spec linkage** | Does the issue body link to `specs/<slug>/`? Does it have a `spec:*` label? |
| **Blocker status** | Is this blocking another issue, a release, or an SLA? |

Present the triage summary to the user **before** proceeding. Use `AskUserQuestion` to confirm the classification or let the user correct it. Batch with Step 5's path-proposal `AskUserQuestion` if the triage output is clear enough to pre-populate options.

## Step 4 — Scan for open tasks

Check two sources in parallel:

**Source A — issue/PR body checkboxes:**
Parse body for `- [ ] …` lines. These are explicit open action items.

**Source B — linked spec:**
If spec linkage was found in triage:
- Read `specs/<slug>/workflow-state.md` → `current_stage`, `status`, per-artifact statuses.
- Read `specs/<slug>/tasks.md` (if exists) → find tasks not marked `done` (lines without `[x]` or status ≠ `done`).

## Step 5 — Classify situation and propose path

Based on triage + task scan, choose one of four cases and propose via a single `AskUserQuestion`:

### Case A — Spec exists with open tasks in `tasks.md`
Display the open task IDs and descriptions.
Propose: "Continue spec workflow — set up worktree and run `/spec:implement` for the next open task."

### Case B — Spec exists, tasks complete, workflow continuing
Read `workflow-state.md` `current_stage`. The spec exists but implementation or a later stage is incomplete.
Map `current_stage` to the command using this table (stage values do not match command names 1:1):

| `current_stage` | Command to dispatch |
|---|---|
| `idea` | `/spec:idea` |
| `research` | `/spec:research` |
| `requirements` | `/spec:requirements` |
| `design` | `/spec:design` |
| `specification` | `/spec:specify` |
| `tasks` | `/spec:tasks` |
| `implementation` | `/spec:implement` |
| `testing` | `/spec:test` |
| `review` | `/spec:review` |
| `release` | `/spec:release` |
| `learning` | `/spec:retro` |

Propose: "Resume spec at stage `<current_stage>` — set up worktree and run `<mapped-command>`."

### Case C — Body has open checkboxes, no linked spec
Display the open checkboxes.
Offer two sub-options:
- `Quick path` — work directly in the worktree without a formal spec (good for small, well-defined tasks).
- `Full workflow` — run `/spec:start` to create a spec and go through the appropriate lifecycle stages.

### Case D — No open tasks, no spec
This is the fresh-work case. Based on triage type, recommend a default approach and let the user confirm or override:

| Type | Recommended approach |
|---|---|
| `bug` | Isolate → write failing test → fix → PR (no spec needed for narrow bugs) |
| `feature` / `enhancement` | Start spec with `/spec:start` → run Lean or Standard depth |
| `docs` | Edit docs directly in worktree → PR |
| `chore` | Direct change in worktree → PR |
| `question` | Surface answer in issue comment — no code change needed |
| `security` | Isolate in worktree → fix → PR (do **not** disclose publicly; flag to user) |
| `performance` | Profile first → write benchmark test → fix → PR |
| `unclear` | Ask one clarifying question before proceeding (escalate per conductor pattern) |

The `AskUserQuestion` options for Case D:
- Recommended approach for detected type (label it "Recommended")
- Alternative: full spec workflow
- "Other" (free text)

## Step 6 — Confirm integration branch and worktree details

**Skip this step entirely if the chosen path is `question`.** No worktree is needed — go directly to Step 8.

Before creating anything, surface to the user:

- **Worktree path:** `.worktrees/issue-<N>-<slug>`
- **Branch name:** `<prefix>/issue-<N>-<slug>` (prefix = `fix` for bugs/security, `feat` for features/enhancements, `docs` for docs, `chore` for chores)
- **Base branch:** for issue targets, the integration branch (resolved in Step 7; typically `develop` or `main`); for PR targets, `headRefName` from Step 2 (the PR's existing head branch).

Batch this into the same `AskUserQuestion` from Step 5 (one call total) if the information is available before the user gate.

## Step 7 — Set up worktree

**Skip this step entirely if the chosen path is `question`.** Go directly to Step 8.

After user confirms, the setup differs by target type:

**Issue target** — create a new branch from the integration branch:

```bash
integration_branch=$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's|^origin/||')
if [ -z "$integration_branch" ]; then
  for candidate in develop main master; do
    git show-ref --quiet "refs/remotes/origin/$candidate" && integration_branch="$candidate" && break
  done
fi
if [ -z "$integration_branch" ]; then
  echo "Cannot resolve integration branch — set origin/HEAD or pass the branch name explicitly."; exit 1
fi
git fetch origin
git worktree add .worktrees/issue-<N>-<slug> \
  -b <prefix>/issue-<N>-<slug> "origin/${integration_branch}"
```

**PR target (same-repo)** — `isCrossRepository == false` — check out the PR's existing head branch so Step 10's push is a fast-forward:

```bash
git fetch origin <headRefName>
git worktree add .worktrees/issue-<N>-<slug> \
  -b <headRefName> "origin/<headRefName>"
```

This creates a local branch `<headRefName>` tracking `origin/<headRefName>`. Step 10 pushes with `git push origin <headRefName>`, which is a plain fast-forward — no force push needed.

**PR target (fork)** — `isCrossRepository == true` — the head branch lives in the contributor's fork, not in `origin`. Add the fork as a temporary remote, fetch from it, and warn the user that Step 10 requires push access to the fork:

```bash
fork_remote="fork-pr-<N>"
fork_url=$(gh pr view <N> --json headRepository --jq '.headRepository.url')
if git remote get-url "$fork_remote" > /dev/null 2>&1; then
  git remote set-url "$fork_remote" "$fork_url"   # update URL in case fork was re-forked
else
  git remote add "$fork_remote" "$fork_url"
fi
git fetch "$fork_remote" <headRefName>
git worktree add .worktrees/issue-<N>-<slug> \
  -b <headRefName> "${fork_remote}/<headRefName>"
```

Warn the user: "This is a fork PR. Step 10 will push to `<headRepositoryOwner.login>/<headRefName>` — you need write access to that fork. If you don't have write access, coordinate with the PR author to push the changes."

Step 10 push for fork target: `git push "$fork_remote" <headRefName>`.

If the local branch already exists (e.g. retrying after a partial run), refuse to use `-B` (force). Surface the conflict and ask whether to delete the branch and re-create or reuse the existing branch.

Bootstrap deps (e.g. `npm ci`). Verify assumes deps are installed.

## Step 8 — Execute

Hand off control to the appropriate mechanism:

**Review-fix path (PR target with unresolved threads):**
Do **not** dispatch `/review-fix` here. `/review-fix` creates a separate worktree and PR per finding — the wrong tool for updating an existing PR. Instead, address each unresolved thread inline inside the current worktree (which is already on `headRefName` from Step 7), commit, and push to the existing PR branch in Step 10. Work through threads sequentially: read the comment, make the targeted change, stage and continue.

**Case A / B (spec workflow):**
Dispatch the mapped `/spec:*` command (Step 5 table) in the worktree. Stage subagent owns the work.

**Case C Quick / Case D narrow fix:**
Follow [`tdd-cycle`](../tdd-cycle/SKILL.md): failing test → fix → refactor on green → `npm run verify`.

**Case C Full-path / Case D feature:**
Dispatch `/spec:start <slug> [AREA]` then `/orchestrate` to run the feature through the appropriate lifecycle stages.

**Case D docs/chore:**
Work directly inside the worktree. Run `npm run verify` before pushing.

**Case D question:**
Draft the answer and post it as a GitHub issue comment:
```bash
gh issue comment <N> --body "<answer>"
```
No PR needed. Exit after comment is posted.

## Step 9 — Run verify

```bash
# inside .worktrees/issue-<N>-<slug>/
npm run verify
```
Fix failures. Do not push with failing verify.

## Step 10 — Commit and open PR

Map triage type to a CI-allowed Conventional Commits type before writing the commit message or PR title. The PR-title gate (`feat|fix|chore|docs|refactor|perf|test|build|ci|revert`) rejects raw triage labels:

| Triage type | CC type |
|---|---|
| `bug` | `fix` |
| `feature` / `enhancement` | `feat` |
| `docs` | `docs` |
| `chore` | `chore` |
| `security` | `fix` |
| `performance` | `perf` |
| `question` | — (no PR; comment only — see Step 8) |
| `unclear` | `chore` (or `fix`/`feat` after clarification) |

Commit (`#` is invalid in scope — PR-title gate rejects it):

**Issue target commit:**
```
<cc-type>: <concise imperative subject>

Closes #<N>
```

**PR target commit** — omit `Closes` (this closes an issue, not a PR):
```
<cc-type>: <concise imperative subject>
```

**Issue target — push and open a new draft PR:**
```bash
git push -u origin <prefix>/issue-<N>-<slug>
gh pr create \
  --title "<cc-type>: <subject>" \
  --body "$(cat <<'EOF'
## Summary
<1-3 bullet points describing what changed>

## Triage
- **Type:** <triage-type>
- **Priority:** <priority>

Closes #<N>

🤖 Resolved via `/issue:tackle <N>`
EOF
)" \
  --draft
```

**PR target — push to the existing PR branch (fast-forward from Step 7); no new PR needed:**
```bash
# Same-repo PR:
git push origin <headRefName>
# Fork PR:
git push fork-pr-<N> <headRefName>
```

Report the PR URL to the user (existing URL for PR target, newly created URL for issue target).

## Step 11 — Post-tackle cleanup (on user request)

On user request after merge:

```bash
git worktree remove .worktrees/issue-<N>-<slug>
# Issue target — delete the topic branch:
git branch -d <prefix>/issue-<N>-<slug>
# PR target (same-repo or fork) — delete the local tracking branch:
git branch -d <headRefName>
# Fork PRs only — remove the temporary remote:
git remote remove fork-pr-<N>
git worktree prune
```

Do not clean up automatically.

## Reporting

After Step 10 completes:

```
Tackled issue #<N>:
  triage:   <type> / <priority>
  worktree: .worktrees/issue-<N>-<slug>
  branch:   <prefix>/issue-<N>-<slug>
  PR:       <url>

Next: review the draft PR, then merge when CI is green.
```

## Do not

- Do **not** force-create the branch (`-B`). If it exists, the prior fix is in flight.
- Do **not** push to `main`, `develop`, or `demo`. Only push the topic branch.
- Do **not** skip triage — classification drives every downstream decision.
- Do **not** run `--no-verify` on commits or pushes.
- Do **not** merge automatically — see [`feedback_autonomous_merge.md`](../../../../.claude/memory/feedback_autonomous_merge.md).
- Do **not** open more than one PR — see [`feedback_pr_hygiene.md`](../../../../.claude/memory/feedback_pr_hygiene.md).
- Do **not** write to `specs/<slug>/` directly — dispatch the appropriate `/spec:*` command and let the stage subagent own the artifact.

## References

- Methodology: `docs/issue-tackle-track.md`
- Conductor pattern: `.claude/skills/_shared/conductor-pattern.md`
- Worktrees: `docs/worktrees.md`
- Branching: `docs/branching.md`
- Verify gate: `docs/verify-gate.md`
- Autonomous merge: `.claude/memory/feedback_autonomous_merge.md`
- PR hygiene: `.claude/memory/feedback_pr_hygiene.md`
- Issues mirror: `issues/README.md` (per ADR-0031)
- TDD cycle: `.claude/skills/tdd-cycle/SKILL.md`
- Spec orchestration: `.claude/skills/orchestrate/SKILL.md`
- Review-fix (for review findings): `.claude/skills/review-fix/SKILL.md`
- Companion tracks: `docs/issue-breakdown-track.md`, `docs/issue-draft-track.md`
