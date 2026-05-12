---
title: "docs/backlog/ — canonical GitHub issue + PR mirror"
date: 2026-05-10
status: draft
authors:
  - Luis Mendez
supersedes: ADR-0031
tags: [design, backlog, github, sync, obsidian]
---

# docs/backlog/ — canonical GitHub issue + PR mirror

## Goal

Collapse three parallel locations for GitHub-derived state into one canonical, Obsidian-compatible folder.

**Removed**
- `issues/` (root, ADR-0031 roadmap mirror)
- `docs/issues/` (archive snapshot)
- `docs/pull-requests/` (archive snapshot)

**Added**
- `docs/backlog/` — single home for every issue and PR record, with structured frontmatter, deterministic tags, wikilink cross-references, and filename-safe slugs.

Supersedes ADR-0031.

## Constraints

- **One canonical folder.** No partial overlap with old locations after migration.
- **Pull-only sync.** GitHub remains the operational tracker. Local files are a mirror plus a Specorator-owned roadmap overlay.
- **Obsidian compatibility.** Frontmatter `tags:` (no `#`), `aliases:` for title-link resolution, wikilinks in body, slugs free of `:`, `/`, `\`, `<`, `>`, `"`, `|`, `?`, `*`.
- **No two-way sync.** Out of scope.
- **Specorator roadmap survives.** `feature_slug`, `stage`, `roadmap_status` remain authoritative locally; sync never overwrites them.

## Folder layout

```
docs/backlog/
  README.md                       # entry point, frontmatter required
  <number>-<slug>.md              # one file per GitHub issue OR PR
  0000-<slug>.md                  # pre-GitHub placeholder; renamed once on first push
```

Slug derived from title at first sync. **Locked** thereafter — title rename in GitHub updates `title:` and `aliases:`, never the filename. One-time exception: `0000-<slug>.md` → `<real-number>-<slug>.md` after `gh issue create`.

Slug rules: kebab-case, lowercase, ≤ 60 chars, Obsidian-disallowed characters stripped.

## Frontmatter schema

```yaml
---
# Identity
number: 183                                 # GH issue/PR number; null pre-push
kind: issue                                 # issue | pull-request
type: bug                                   # prd | task | requirement | bug | deliverable | issue | pull-request
type_locked: false                          # true = sync respects manual type override
title: "v0.6.1 — Issue-breakdown track close-out"
aliases:
  - "v0.6.1 — Issue-breakdown track close-out"

# GitHub state (sync-owned: overwrite on every pull)
state: open                                 # open | closed
state_reason: null
url: "https://github.com/Luis85/agentic-workflow/issues/183"
author: Luis85
labels: [enhancement, roadmap, P2, "roadmap:issue-breakdown", v0.6.1]
milestone: v0.6.1
assignees: []
created_at: "2026-05-02T10:27:01Z"
updated_at: "2026-05-08T09:51:45Z"
closed_at: null
comments_count: 2
events_count: 33
locked: false

# Roadmap (Specorator-owned: written on create, never overwritten on update)
feature_slug: issue-breakdown-track         # null if no spec mapping
stage: implementation                        # mirrors workflow-state.md current_stage
roadmap_status: in-progress                  # planned | in-progress | in-review | shipped | cancelled

# PR-only (null when kind=issue; kept in schema for uniform shape)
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

# Obsidian (sync-owned: regenerated deterministically)
tags:
  - enhancement
  - roadmap
  - P2
  - "kind/issue"
  - "type/bug"
  - "status/in-progress"
  - "milestone/v0.6.1"
---
```

### Field ownership

| Field set | Owner | Sync behavior on pull |
|---|---|---|
| `number, kind, title, state, state_reason, url, author, labels, milestone, assignees, created_at, updated_at, closed_at, comments_count, events_count, locked, draft, merged, merged_at, merge_commit_sha, base_ref, head_ref, review_count, review_comments_count, commit_count, changed_files, additions, deletions` | sync | overwrite |
| `tags, aliases` | sync | regenerate deterministically |
| `type` | sync | overwrite unless `type_locked: true` |
| `feature_slug, stage, roadmap_status` | Specorator | write on create; never touch on update |
| body | sync | rewrite (cross-ref transform); preserve `Source:` line |

## Type inference

Sync runs on every pull.

```
if type_locked == true:           keep existing type
elif label match (priority order, first wins):
   bug         → bug
   prd         → prd
   requirement → requirement
   task        → task
   deliverable → deliverable
else fallback to kind:            issue → type=issue, pull-request → type=pull-request
```

Configurable via `tools/backlog-config.yml`:

```yaml
type_priority: [bug, prd, requirement, task, deliverable]
label_aliases:
  bug: [bug, defect]
  prd: [prd, product-requirements]
  requirement: [requirement, req]
  task: [task, chore]
  deliverable: [deliverable, milestone-deliverable]
```

## Tag generation

Sync-owned, regenerated every pull. Manual edits to `tags:` are overwritten.

```
tags = unique(
    labels                          # raw GitHub labels
  + ["kind/" + kind]                # nested Obsidian tag
  + ["type/" + type]
  + ["status/" + roadmap_status]
  + (["milestone/" + milestone]     # only when milestone non-null
     if milestone)
)
```

Slashes produce nested Obsidian tags. YAML quotes strings with `:` or `/`.

## Body rewrite

- `#123` → `[[123-<slug>]]` if `docs/backlog/123-*.md` exists; else leave `#123`.
- `https://github.com/<org>/<repo>/issues/123` and `/pull/123` → same wikilink rewrite.
- ADR mentions (`ADR-0031`) → `[[../adr/0031-...]]` (best-effort glob).
- Original GitHub URL preserved at top: `Source: <url>`.
- Comments and review threads rendered as `## Comments` / `## Reviews` sections (initial pass: same shape as current archive-sync).

## Sync script — `scripts/sync-backlog.ts`

Pull-only. Replaces both `sync:issues` and `sync:github-archive`.

### Pipeline

```
1. preflight     gh CLI present + authed; repo detected
2. fetch         gh issue list --state all --json ... (paginated)
                 gh pr list    --state all --json ... (paginated)
3. enrich        per item: gh issue view <n> --json comments,timeline (events)
                          gh pr view    <n> --json reviews,reviewComments
4. read local    walk docs/backlog/*.md; parse frontmatter; index by `number`
5. plan          per GH item:
                   - new          → create file
                   - existing     → diff sync-owned fields, build patch
                   - 0000-*.md    → match to GH item via `feature_slug` (preferred) or by slug==kebab(title);
                                     on match, rename to <real-number>-<slug>.md and overwrite `number`
                   - locked       → respect type_locked, feature_slug, stage, roadmap_status
6. apply         write files (skip if --dry-run)
7. report        per file: ok | update | create | rename | skip <reason>
```

### Flags

```
--dry-run        plan only, no writes
--json           JSON summary
--filter <num>   sync single item (debug)
--no-enrich      skip comments/reviews fetch (faster, lossy body)
```

### Rate limit

- Single `gh` session.
- Backoff on 429/503.
- Retry once on transient failure; abort on persistent.

## Migration script — `scripts/migrate-backlog.ts`

One-shot. Deleted after the migration PR merges.

### Pipeline

```
1. inventory     read docs/issues/*.md, docs/pull-requests/*.md, issues/*.md
                 (skip README.md in each; flag kebab-case contributor notes for manual review)
2. parse         extract old frontmatter; preserve human-authored body sections
3. classify      old `record_type: issue|pull_request` → new `kind: issue|pull-request`
                 old roadmap fields (issues/) → new feature_slug/stage/roadmap_status
4. derive        slug from current title (or existing slug if from issues/<n>-<slug>.md)
                 type via Section "Type inference" rules
                 tags + aliases regenerated
5. rewrite       new frontmatter shape (above)
                 body cross-ref transform
6. write         docs/backlog/<n>-<slug>.md (skip 0-*.md placeholders with no real number)
7. delete        docs/issues/, docs/pull-requests/, issues/ (folders + READMEs)
8. write README  docs/backlog/README.md
9. log           docs/backlog/.migration-log.md — old-path → new-path table + run timestamp
```

### Edge cases

- `docs/issues/2026-04-27-github-issue-publish-plan.md` (kebab contributor note, no GitHub number) → flag for manual relocation; record in migration log; do not delete original until manual review.
- Old `issues/0-<slug>.md` (pre-GitHub placeholder) → `docs/backlog/0000-<slug>.md`.
- Old issue file with no `feature_slug` → set `feature_slug: null`, no error.
- Frontmatter parse failure → log and skip; aggregate report at end.

### Idempotency

- Aborts if `docs/backlog/` is already populated (>1 file beyond README).
- `--force` flag for dev re-runs.

### Verification

- `npm run check:backlog` passes after migration.
- File-count assertion: `count(docs/backlog/*.md) == count(old_locations) - flagged-notes - placeholders-without-number + 1 (README)`.

## Drift check — `scripts/check-backlog.ts`

Warn-only by default. Not added to `npm run verify` (consistent with current `check:issues`).

```
- frontmatter schema validation (required fields; enum values for kind/type/roadmap_status)
- type_locked is boolean
- aliases includes title
- tags includes kind/<x>, type/<x>, status/<x>
- feature_slug, when non-null, points to existing specs/<slug>/
- specs/<slug>/ without any docs/backlog/*.md referencing it → warn
- exit 1 only on malformed frontmatter; warn (exit 0) on linkage drift
```

## CI workflow — `.github/workflows/sync-backlog.yml`

Renamed from `sync-github-archive.yml`.

- Cron: `17 3 * * *` (unchanged).
- Branch: `automation/backlog-sync` (new). Old `automation/github-archive-sync` deleted after final merge of the rename PR.
- Path filter on commit: `docs/backlog`.
- PR title: `chore(backlog): sync issues and pull requests`.
- Commit message: same.
- Auto-merge: `gh pr merge --auto --squash --delete-branch` (unchanged).
- Concurrency group: `sync-backlog`.

## ADRs

- **ADR-0031** → status `superseded`, `superseded-by: ADR-XXXX`. Body unchanged per constitution.
- **New ADR-XXXX** "Adopt docs/backlog/ as canonical issue + PR mirror"
  - Decision: single folder; `kind` + `type` model; sync-owned vs Specorator-owned field partition; label→type inference; Obsidian compatibility (tags, aliases, wikilinks, safe slugs); one-shot migration.
  - Considered options:
    - Keep dual ADR-0031 layout — rejected; perpetuates split.
    - Full two-way sync — rejected; complexity not justified.
    - Database-backed mirror — rejected; conflicts with file-first principle.

## Cross-cutting doc and tooling updates (same PR as the new ADR)

- `docs/sink.md` — replace `issues/`, `docs/issues/`, `docs/pull-requests/` rows with single `docs/backlog/` row.
- `docs/release-package-contents.md` — same.
- `AGENTS.md`, `CLAUDE.md` — path references.
- `.claude/skills/issue-pr-sync/SKILL.md`, `issue-draft/SKILL.md`, `issue-breakdown/SKILL.md`, `tackle-issue/SKILL.md` — path references.
- `.claude/agents/issue-draft.md` — path references.
- `.claude/commands/spec/start.md` — write placeholder to `docs/backlog/0000-<slug>.md`.
- `claude-plugin/specorator/...` — bundle is generated; run `build:claude-plugin` before commit; CI checks bundle-vs-source diff.
- `package.json` — remove `sync:issues` + `sync:github-archive`; add `sync:backlog`, `check:backlog`.
- `tools/automation-registry.yml` — replace entries.
- `_typos.toml`, `.graphifyignore` — replace path patterns.

## CI exemption for generated files

The daily backlog sync writes 100+ files at once. Full-CI workflows that trigger on path changes (verify, markdownlint, typos, CodeQL, scorecard, etc.) must exempt `docs/backlog/**` via `paths-ignore`. The sync workflow itself runs `check:backlog` after `sync:backlog`, so schema validation still happens on every sync — just not on every adjacent PR.

Reviewer responsibility: any future workflow added to `.github/workflows/` whose trigger could fire on file-path changes must include `docs/backlog/**` in `paths-ignore`.

## Out of scope (deferred)

- Two-way sync (push local edits to GitHub).
- Full comment/review threading rendering improvements.
- Shipping `.obsidian/` vault config files.
- Backlog dashboards or Dataview query libraries (sample queries in README only).

## Risks

| Risk | Mitigation |
|---|---|
| Migration loses human-authored content from `docs/issues/`. | Preserve body sections that fall outside generated `## Body`, `## Comments`, `## Reviews` markers; flag any file with mixed content for manual review in migration log. |
| Slug collisions if two issues share the same title. | Slug includes `<number>-` prefix; collisions only possible with same number, which GitHub disallows. |
| `tags:` regeneration overwrites a user's manual tag. | Documented contract: `tags:` is sync-owned. User-only tags belong in a separate `extra_tags:` field (future extension; not in v1). |
| ADR-0031 references in old commit messages and PR bodies become dead. | Acceptable; ADR remains discoverable as superseded. |
| Plugin bundle drift between `.claude/` source and `claude-plugin/specorator/` bundle. | CI bundle-vs-source diff check (already exists, per memory). |

## Acceptance criteria

1. `docs/backlog/` exists with README and ≥ 20 migrated files.
2. `issues/`, `docs/issues/`, `docs/pull-requests/` deleted.
3. `npm run sync:backlog -- --dry-run` reports zero changes immediately after migration.
4. `npm run check:backlog` passes (no malformed frontmatter; linkage warnings allowed).
5. Existing 11 issues + 9 PRs all present in `docs/backlog/` with new schema.
6. Wikilink cross-references resolve in Obsidian for at least 3 sampled cross-referenced items.
7. ADR-0031 status updated to `superseded`; new ADR exists and is referenced from `docs/sink.md`.
8. `.github/workflows/sync-backlog.yml` runs successfully on next scheduled tick (or manual `workflow_dispatch`) and produces no diff against the just-migrated state.
9. Plugin bundle (`claude-plugin/specorator/`) regenerated and committed; bundle-vs-source CI check green.
