---
number: 60
kind: pull-request
type: pull-request
type_locked: false
title: "chore(ci): add dependabot, PR-title lint, typos, README badges"
aliases:
  - "chore(ci): add dependabot, PR-title lint, typos, README badges"
state: closed
state_reason: null
url: https://github.com/Luis85/agentic-workflow/pull/60
author: Luis85
labels: []
milestone: null
assignees: []
created_at: 2026-04-28T21:51:32Z
updated_at: 2026-04-28T22:00:59Z
closed_at: 2026-04-28T22:00:56Z
comments_count: 0
events_count: 3
locked: false
feature_slug: null
stage: null
roadmap_status: cancelled
draft: false
merged: true
merged_at: 2026-04-28T22:00:56Z
merge_commit_sha: f914e46bfa548bdaad4e9d2df9a4c329afd00737
base_ref: main
head_ref: chore/ci-automation
review_count: 1
review_comments_count: 6
commit_count: 3
changed_files: 9
additions: 281
deletions: 4
tags:
  - kind/pull-request
  - type/pull-request
  - status/cancelled
---

Source: https://github.com/Luis85/agentic-workflow/pull/60

## What does this PR do?

Adds three CI automations + visibility surface that pair with the security gates landed in [[56-chore-ci-add-actionlint-zizmor-gitleaks-security-gates]]:

| Addition | What it enforces |
| --- | --- |
| **`.github/dependabot.yml`** | Weekly bumps for pinned GitHub Actions and npm dev-dependencies. Closes the SHA-pin policy loop from [[56-chore-ci-add-actionlint-zizmor-gitleaks-security-gates]]. |
| **`.github/workflows/pr-title.yml`** | Conventional Commits validator (`feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `revert`). Runs as `pull_request_target` so external contributors are validated without write tokens. |
| **`.github/workflows/typos.yml` + `_typos.toml`** | Repo-wide spell check; ignore-regex covers trace-ID identifiers, allowlist covers project terms and intentional non-words. |
| **README badges row** | Verify · gitleaks · typos · zizmor — visible CI health on the repo home page. |

### Dropped from the bundle: markdownlint

`markdownlint-cli2` was scoped but pulled out — existing artefact templates produce ~2000 findings on first run, dominated by table-pipe-spacing (`MD060`), heading rules around H1 placeholders (`MD025`), and fenced-code language tags (`MD040`). Adding it as-is would either spam CI or require disabling so many rules that the check becomes a no-op. Tracked as a follow-up that should land as a dedicated cleanup PR. Rationale captured in [`docs/ci-automation.md`](../blob/chore/ci-automation/docs/ci-automation.md#why-not-markdownlint-yet).

### Real typo fix included

While iterating on `_typos.toml`, the new check surfaced a real defect: `browseable` → `browsable` in `docs/daily-reviews/README.md` (3 instances). Fix is in this PR — meta-validation that the gate works.

## Type of change

- [x] Workflow / process change (requires ADR if irreversible)

> Reversible: each workflow / config file is independent. No ADR filed.

## Checklist

- [x] `npm run verify` gate is green locally
- [x] typos pass locally with the new config (verified with `crate-ci/typos` v1.45.2 binary)
- [x] Docs and steering files updated in this PR — no \"I'll do it after\"
  - New: `docs/ci-automation.md`
  - Updated: `docs/sink.md` (workflow + config registry rows), `docs/security-ci.md` (Dependabot link), `README.md` (badges)
- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected
- [x] ADR filed if this is an irreversible architectural decision — N/A
- [x] \`workflow-state.md\` updated if a stage changed — N/A
- [x] Examples in \`examples/\` updated or noted as unaffected — unaffected

## Notes for reviewer

- **Dependabot first run** will likely open multiple PRs next Monday once GitHub registers the config. Expect 1-2 actions PRs and 0-1 npm PR depending on what's outdated.
- **PR-title check** scoped to `pull_request_target` so the action only sees the title, not the PR contents — safe for forks.
- **typos config decision:** `locale` is intentionally **not** locked. Repo mixes en-us / en-gb spellings across documents; default typos behaviour is permissive on US/UK splits and only flags actual typos. Adopters who want strict locale enforcement should add the locale and run a one-shot rewrite — documented in `docs/ci-automation.md`.
- **Action SHAs** for the new actions resolved fresh:
  - \`amannn/action-semantic-pull-request@48f256284bd46cdaab1048c3721360e808335d50\` # v6.1.1
  - \`crate-ci/typos@7c572958218557a3272c2d6719629443b5cc26fd\` # v1.45.2
  - \`actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd\` # v6.0.2 (already pinned in [[56-chore-ci-add-actionlint-zizmor-gitleaks-security-gates]])

## Test plan

- [ ] CI: \`Verify\`, \`actionlint\`, \`zizmor\`, \`gitleaks\`, \`typos\`, \`pr-title\` all green on this PR
- [ ] PR title itself passes the Conventional Commits check (it does — \`chore(ci): ...\`)
- [ ] After merge: badges appear in README on the GitHub home page
- [ ] After merge: Dependabot opens its first PR next Monday morning UTC

🤖 Generated with [Claude Code](https://claude.com/claude-code)
