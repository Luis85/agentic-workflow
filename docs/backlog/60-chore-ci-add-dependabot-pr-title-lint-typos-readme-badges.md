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

# chore(ci): add dependabot, PR-title lint, typos, README badges

Source: https://github.com/Luis85/agentic-workflow/pull/60

## Body

## What does this PR do?

Adds three CI automations + visibility surface that pair with the security gates landed in #56:

| Addition | What it enforces |
| --- | --- |
| **`.github/dependabot.yml`** | Weekly bumps for pinned GitHub Actions and npm dev-dependencies. Closes the SHA-pin policy loop from #56. |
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
  - \`actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd\` # v6.0.2 (already pinned in #56)

## Test plan

- [ ] CI: \`Verify\`, \`actionlint\`, \`zizmor\`, \`gitleaks\`, \`typos\`, \`pr-title\` all green on this PR
- [ ] PR title itself passes the Conventional Commits check (it does — \`chore(ci): ...\`)
- [ ] After merge: badges appear in README on the GitHub home page
- [ ] After merge: Dependabot opens its first PR next Monday morning UTC

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Comments
_No comments._

## Issue Events

```json
[
  {
    "id": 24967190951,
    "node_id": "HRDE_lADOSNUxQM8AAAABAxG94s8AAAAF0CkZpw",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967190951",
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
    "created_at": "2026-04-28T22:00:59Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
      "id": 4346461666,
      "node_id": "PR_kwDOSNUxQM7WgJ4n",
      "number": 60,
      "title": "chore(ci): add dependabot, PR-title lint, typos, README badges",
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
      "comments": 0,
      "created_at": "2026-04-28T21:51:32Z",
      "updated_at": "2026-04-28T22:00:59Z",
      "closed_at": "2026-04-28T22:00:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/60.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/60.patch",
        "merged_at": "2026-04-28T22:00:56Z"
      },
      "body": "## What does this PR do?\n\nAdds three CI automations + visibility surface that pair with the security gates landed in #56:\n\n| Addition | What it enforces |\n| --- | --- |\n| **`.github/dependabot.yml`** | Weekly bumps for pinned GitHub Actions and npm dev-dependencies. Closes the SHA-pin policy loop from #56. |\n| **`.github/workflows/pr-title.yml`** | Conventional Commits validator (`feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `revert`). Runs as `pull_request_target` so external contributors are validated without write tokens. |\n| **`.github/workflows/typos.yml` + `_typos.toml`** | Repo-wide spell check; ignore-regex covers trace-ID identifiers, allowlist covers project terms and intentional non-words. |\n| **README badges row** | Verify · gitleaks · typos · zizmor — visible CI health on the repo home page. |\n\n### Dropped from the bundle: markdownlint\n\n`markdownlint-cli2` was scoped but pulled out — existing artefact templates produce ~2000 findings on first run, dominated by table-pipe-spacing (`MD060`), heading rules around H1 placeholders (`MD025`), and fenced-code language tags (`MD040`). Adding it as-is would either spam CI or require disabling so many rules that the check becomes a no-op. Tracked as a follow-up that should land as a dedicated cleanup PR. Rationale captured in [`docs/ci-automation.md`](../blob/chore/ci-automation/docs/ci-automation.md#why-not-markdownlint-yet).\n\n### Real typo fix included\n\nWhile iterating on `_typos.toml`, the new check surfaced a real defect: `browseable` → `browsable` in `docs/daily-reviews/README.md` (3 instances). Fix is in this PR — meta-validation that the gate works.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow / config file is independent. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] typos pass locally with the new config (verified with `crate-ci/typos` v1.45.2 binary)\n- [x] Docs and steering files updated in this PR — no \\\"I'll do it after\\\"\n  - New: `docs/ci-automation.md`\n  - Updated: `docs/sink.md` (workflow + config registry rows), `docs/security-ci.md` (Dependabot link), `README.md` (badges)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A\n- [x] \\`workflow-state.md\\` updated if a stage changed — N/A\n- [x] Examples in \\`examples/\\` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **Dependabot first run** will likely open multiple PRs next Monday once GitHub registers the config. Expect 1-2 actions PRs and 0-1 npm PR depending on what's outdated.\n- **PR-title check** scoped to `pull_request_target` so the action only sees the title, not the PR contents — safe for forks.\n- **typos config decision:** `locale` is intentionally **not** locked. Repo mixes en-us / en-gb spellings across documents; default typos behaviour is permissive on US/UK splits and only flags actual typos. Adopters who want strict locale enforcement should add the locale and run a one-shot rewrite — documented in `docs/ci-automation.md`.\n- **Action SHAs** for the new actions resolved fresh:\n  - \\`amannn/action-semantic-pull-request@48f256284bd46cdaab1048c3721360e808335d50\\` # v6.1.1\n  - \\`crate-ci/typos@7c572958218557a3272c2d6719629443b5cc26fd\\` # v1.45.2\n  - \\`actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd\\` # v6.0.2 (already pinned in #56)\n\n## Test plan\n\n- [ ] CI: \\`Verify\\`, \\`actionlint\\`, \\`zizmor\\`, \\`gitleaks\\`, \\`typos\\`, \\`pr-title\\` all green on this PR\n- [ ] PR title itself passes the Conventional Commits check (it does — \\`chore(ci): ...\\`)\n- [ ] After merge: badges appear in README on the GitHub home page\n- [ ] After merge: Dependabot opens its first PR next Monday morning UTC\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24967189808,
    "node_id": "CE_lADOSNUxQM8AAAABAxG94s8AAAAF0CkVMA",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967189808",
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
    "created_at": "2026-04-28T22:00:56Z",
    "state_reason": null,
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
      "id": 4346461666,
      "node_id": "PR_kwDOSNUxQM7WgJ4n",
      "number": 60,
      "title": "chore(ci): add dependabot, PR-title lint, typos, README badges",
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
      "comments": 0,
      "created_at": "2026-04-28T21:51:32Z",
      "updated_at": "2026-04-28T22:00:59Z",
      "closed_at": "2026-04-28T22:00:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/60.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/60.patch",
        "merged_at": "2026-04-28T22:00:56Z"
      },
      "body": "## What does this PR do?\n\nAdds three CI automations + visibility surface that pair with the security gates landed in #56:\n\n| Addition | What it enforces |\n| --- | --- |\n| **`.github/dependabot.yml`** | Weekly bumps for pinned GitHub Actions and npm dev-dependencies. Closes the SHA-pin policy loop from #56. |\n| **`.github/workflows/pr-title.yml`** | Conventional Commits validator (`feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `revert`). Runs as `pull_request_target` so external contributors are validated without write tokens. |\n| **`.github/workflows/typos.yml` + `_typos.toml`** | Repo-wide spell check; ignore-regex covers trace-ID identifiers, allowlist covers project terms and intentional non-words. |\n| **README badges row** | Verify · gitleaks · typos · zizmor — visible CI health on the repo home page. |\n\n### Dropped from the bundle: markdownlint\n\n`markdownlint-cli2` was scoped but pulled out — existing artefact templates produce ~2000 findings on first run, dominated by table-pipe-spacing (`MD060`), heading rules around H1 placeholders (`MD025`), and fenced-code language tags (`MD040`). Adding it as-is would either spam CI or require disabling so many rules that the check becomes a no-op. Tracked as a follow-up that should land as a dedicated cleanup PR. Rationale captured in [`docs/ci-automation.md`](../blob/chore/ci-automation/docs/ci-automation.md#why-not-markdownlint-yet).\n\n### Real typo fix included\n\nWhile iterating on `_typos.toml`, the new check surfaced a real defect: `browseable` → `browsable` in `docs/daily-reviews/README.md` (3 instances). Fix is in this PR — meta-validation that the gate works.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow / config file is independent. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] typos pass locally with the new config (verified with `crate-ci/typos` v1.45.2 binary)\n- [x] Docs and steering files updated in this PR — no \\\"I'll do it after\\\"\n  - New: `docs/ci-automation.md`\n  - Updated: `docs/sink.md` (workflow + config registry rows), `docs/security-ci.md` (Dependabot link), `README.md` (badges)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A\n- [x] \\`workflow-state.md\\` updated if a stage changed — N/A\n- [x] Examples in \\`examples/\\` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **Dependabot first run** will likely open multiple PRs next Monday once GitHub registers the config. Expect 1-2 actions PRs and 0-1 npm PR depending on what's outdated.\n- **PR-title check** scoped to `pull_request_target` so the action only sees the title, not the PR contents — safe for forks.\n- **typos config decision:** `locale` is intentionally **not** locked. Repo mixes en-us / en-gb spellings across documents; default typos behaviour is permissive on US/UK splits and only flags actual typos. Adopters who want strict locale enforcement should add the locale and run a one-shot rewrite — documented in `docs/ci-automation.md`.\n- **Action SHAs** for the new actions resolved fresh:\n  - \\`amannn/action-semantic-pull-request@48f256284bd46cdaab1048c3721360e808335d50\\` # v6.1.1\n  - \\`crate-ci/typos@7c572958218557a3272c2d6719629443b5cc26fd\\` # v1.45.2\n  - \\`actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd\\` # v6.0.2 (already pinned in #56)\n\n## Test plan\n\n- [ ] CI: \\`Verify\\`, \\`actionlint\\`, \\`zizmor\\`, \\`gitleaks\\`, \\`typos\\`, \\`pr-title\\` all green on this PR\n- [ ] PR title itself passes the Conventional Commits check (it does — \\`chore(ci): ...\\`)\n- [ ] After merge: badges appear in README on the GitHub home page\n- [ ] After merge: Dependabot opens its first PR next Monday morning UTC\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  },
  {
    "id": 24967189754,
    "node_id": "ME_lADOSNUxQM8AAAABAxG94s8AAAAF0CkU-g",
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967189754",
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
    "commit_id": "f914e46bfa548bdaad4e9d2df9a4c329afd00737",
    "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f914e46bfa548bdaad4e9d2df9a4c329afd00737",
    "created_at": "2026-04-28T22:00:56Z",
    "issue": {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60",
      "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
      "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/labels{/name}",
      "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/comments",
      "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/events",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
      "id": 4346461666,
      "node_id": "PR_kwDOSNUxQM7WgJ4n",
      "number": 60,
      "title": "chore(ci): add dependabot, PR-title lint, typos, README badges",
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
      "comments": 0,
      "created_at": "2026-04-28T21:51:32Z",
      "updated_at": "2026-04-28T22:00:59Z",
      "closed_at": "2026-04-28T22:00:56Z",
      "assignee": null,
      "author_association": "OWNER",
      "active_lock_reason": null,
      "draft": false,
      "pull_request": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
        "diff_url": "https://github.com/Luis85/agentic-workflow/pull/60.diff",
        "patch_url": "https://github.com/Luis85/agentic-workflow/pull/60.patch",
        "merged_at": "2026-04-28T22:00:56Z"
      },
      "body": "## What does this PR do?\n\nAdds three CI automations + visibility surface that pair with the security gates landed in #56:\n\n| Addition | What it enforces |\n| --- | --- |\n| **`.github/dependabot.yml`** | Weekly bumps for pinned GitHub Actions and npm dev-dependencies. Closes the SHA-pin policy loop from #56. |\n| **`.github/workflows/pr-title.yml`** | Conventional Commits validator (`feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `revert`). Runs as `pull_request_target` so external contributors are validated without write tokens. |\n| **`.github/workflows/typos.yml` + `_typos.toml`** | Repo-wide spell check; ignore-regex covers trace-ID identifiers, allowlist covers project terms and intentional non-words. |\n| **README badges row** | Verify · gitleaks · typos · zizmor — visible CI health on the repo home page. |\n\n### Dropped from the bundle: markdownlint\n\n`markdownlint-cli2` was scoped but pulled out — existing artefact templates produce ~2000 findings on first run, dominated by table-pipe-spacing (`MD060`), heading rules around H1 placeholders (`MD025`), and fenced-code language tags (`MD040`). Adding it as-is would either spam CI or require disabling so many rules that the check becomes a no-op. Tracked as a follow-up that should land as a dedicated cleanup PR. Rationale captured in [`docs/ci-automation.md`](../blob/chore/ci-automation/docs/ci-automation.md#why-not-markdownlint-yet).\n\n### Real typo fix included\n\nWhile iterating on `_typos.toml`, the new check surfaced a real defect: `browseable` → `browsable` in `docs/daily-reviews/README.md` (3 instances). Fix is in this PR — meta-validation that the gate works.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow / config file is independent. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] typos pass locally with the new config (verified with `crate-ci/typos` v1.45.2 binary)\n- [x] Docs and steering files updated in this PR — no \\\"I'll do it after\\\"\n  - New: `docs/ci-automation.md`\n  - Updated: `docs/sink.md` (workflow + config registry rows), `docs/security-ci.md` (Dependabot link), `README.md` (badges)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A\n- [x] \\`workflow-state.md\\` updated if a stage changed — N/A\n- [x] Examples in \\`examples/\\` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **Dependabot first run** will likely open multiple PRs next Monday once GitHub registers the config. Expect 1-2 actions PRs and 0-1 npm PR depending on what's outdated.\n- **PR-title check** scoped to `pull_request_target` so the action only sees the title, not the PR contents — safe for forks.\n- **typos config decision:** `locale` is intentionally **not** locked. Repo mixes en-us / en-gb spellings across documents; default typos behaviour is permissive on US/UK splits and only flags actual typos. Adopters who want strict locale enforcement should add the locale and run a one-shot rewrite — documented in `docs/ci-automation.md`.\n- **Action SHAs** for the new actions resolved fresh:\n  - \\`amannn/action-semantic-pull-request@48f256284bd46cdaab1048c3721360e808335d50\\` # v6.1.1\n  - \\`crate-ci/typos@7c572958218557a3272c2d6719629443b5cc26fd\\` # v1.45.2\n  - \\`actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd\\` # v6.0.2 (already pinned in #56)\n\n## Test plan\n\n- [ ] CI: \\`Verify\\`, \\`actionlint\\`, \\`zizmor\\`, \\`gitleaks\\`, \\`typos\\`, \\`pr-title\\` all green on this PR\n- [ ] PR title itself passes the Conventional Commits check (it does — \\`chore(ci): ...\\`)\n- [ ] After merge: badges appear in README on the GitHub home page\n- [ ] After merge: Dependabot opens its first PR next Monday morning UTC\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/reactions",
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
      "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/timeline",
      "performed_via_github_app": null,
      "state_reason": null
    },
    "performed_via_github_app": null
  }
]
```

## Reviews

### Review 4192719763

- Author: github-advanced-security[bot]
- State: COMMENTED
- Commit: 4847d573db68f9c435a5473754ad60343eccfb15
- Submitted: 2026-04-28T21:51:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/60#pullrequestreview-4192719763

_No body._

## Review Comments

### Review Comment 3157440275

- Author: github-advanced-security[bot]
- Path: .github/workflows/pr-title.yml
- Line: 13
- Commit: 21bfebfc8a1f37e11ada910fbc803b11684242cb
- Created: 2026-04-28T21:51:55Z
- Updated: 2026-04-28T21:51:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440275

```diff
@@ -0,0 +1,40 @@
+name: pr-title
+
+on:
+  pull_request_target:
+    types:
+      - opened
+      - edited
+      - reopened
+      - synchronize
```

## zizmor / 

use of fundamentally insecure workflow trigger

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/33)

### Review Comment 3157440289

- Author: github-advanced-security[bot]
- Path: .github/dependabot.yml
- Line: 5
- Commit: 21bfebfc8a1f37e11ada910fbc803b11684242cb
- Created: 2026-04-28T21:51:56Z
- Updated: 2026-04-28T21:51:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440289

```diff
@@ -0,0 +1,46 @@
+version: 2
+
+updates:
+  # GitHub Actions — keep SHA pins fresh
+  - package-ecosystem: github-actions
```

## zizmor / 

insufficient cooldown in Dependabot updates

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/31)

### Review Comment 3157440291

- Author: github-advanced-security[bot]
- Path: .github/dependabot.yml
- Line: 33
- Commit: 21bfebfc8a1f37e11ada910fbc803b11684242cb
- Created: 2026-04-28T21:51:56Z
- Updated: 2026-04-28T21:51:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440291

```diff
@@ -0,0 +1,46 @@
+version: 2
+
+updates:
+  # GitHub Actions — keep SHA pins fresh
+  - package-ecosystem: github-actions
+    directory: /
+    schedule:
+      interval: weekly
+      day: monday
+      time: "06:00"
+      timezone: Etc/UTC
+    open-pull-requests-limit: 5
+    commit-message:
+      prefix: chore
+      include: scope
+    labels:
+      - area:ci
+      - dependencies
+    groups:
+      actions-minor-and-patch:
+        update-types:
+          - minor
+          - patch
+
+  # npm — verify-gate tooling
+  - package-ecosystem: npm
```

## zizmor / 

insufficient cooldown in Dependabot updates

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/32)

### Review Comment 3157440304

- Author: github-advanced-security[bot]
- Path: .github/workflows/pr-title.yml
- Line: 13
- Commit: 21bfebfc8a1f37e11ada910fbc803b11684242cb
- Created: 2026-04-28T21:51:56Z
- Updated: 2026-04-28T21:51:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440304

```diff
@@ -0,0 +1,40 @@
+name: pr-title
+
+on:
+  pull_request_target:
+    types:
+      - opened
+      - edited
+      - reopened
+      - synchronize
```

## zizmor / 

insufficient job-level concurrency limits

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/35)

### Review Comment 3157440312

- Author: github-advanced-security[bot]
- Path: .github/workflows/pr-title.yml
- Line: 23
- Commit: 21bfebfc8a1f37e11ada910fbc803b11684242cb
- Created: 2026-04-28T21:51:56Z
- Updated: 2026-04-28T21:51:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440312

```diff
@@ -0,0 +1,40 @@
+name: pr-title
+
+on:
+  pull_request_target:
+    types:
+      - opened
+      - edited
+      - reopened
+      - synchronize
+
+permissions:
+  pull-requests: read
```

## zizmor / 

permissions without explanatory comments

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/34)

### Review Comment 3157440319

- Author: github-advanced-security[bot]
- Path: .github/workflows/typos.yml
- Line: 7
- Commit: 21bfebfc8a1f37e11ada910fbc803b11684242cb
- Created: 2026-04-28T21:51:56Z
- Updated: 2026-04-28T21:51:56Z
- URL: https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440319

```diff
@@ -0,0 +1,23 @@
+name: typos
+
+on:
+  pull_request:
+  push:
+    branches:
+      - main
```

## zizmor / 

insufficient job-level concurrency limits

[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/36)

## Raw API Payload

<details>
<summary>JSON snapshot</summary>

```json
{
  "type": "pull_request",
  "item": {
    "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
    "id": 3598753319,
    "node_id": "PR_kwDOSNUxQM7WgJ4n",
    "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
    "diff_url": "https://github.com/Luis85/agentic-workflow/pull/60.diff",
    "patch_url": "https://github.com/Luis85/agentic-workflow/pull/60.patch",
    "issue_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60",
    "number": 60,
    "state": "closed",
    "locked": false,
    "title": "chore(ci): add dependabot, PR-title lint, typos, README badges",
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
    "body": "## What does this PR do?\n\nAdds three CI automations + visibility surface that pair with the security gates landed in #56:\n\n| Addition | What it enforces |\n| --- | --- |\n| **`.github/dependabot.yml`** | Weekly bumps for pinned GitHub Actions and npm dev-dependencies. Closes the SHA-pin policy loop from #56. |\n| **`.github/workflows/pr-title.yml`** | Conventional Commits validator (`feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `revert`). Runs as `pull_request_target` so external contributors are validated without write tokens. |\n| **`.github/workflows/typos.yml` + `_typos.toml`** | Repo-wide spell check; ignore-regex covers trace-ID identifiers, allowlist covers project terms and intentional non-words. |\n| **README badges row** | Verify · gitleaks · typos · zizmor — visible CI health on the repo home page. |\n\n### Dropped from the bundle: markdownlint\n\n`markdownlint-cli2` was scoped but pulled out — existing artefact templates produce ~2000 findings on first run, dominated by table-pipe-spacing (`MD060`), heading rules around H1 placeholders (`MD025`), and fenced-code language tags (`MD040`). Adding it as-is would either spam CI or require disabling so many rules that the check becomes a no-op. Tracked as a follow-up that should land as a dedicated cleanup PR. Rationale captured in [`docs/ci-automation.md`](../blob/chore/ci-automation/docs/ci-automation.md#why-not-markdownlint-yet).\n\n### Real typo fix included\n\nWhile iterating on `_typos.toml`, the new check surfaced a real defect: `browseable` → `browsable` in `docs/daily-reviews/README.md` (3 instances). Fix is in this PR — meta-validation that the gate works.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow / config file is independent. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] typos pass locally with the new config (verified with `crate-ci/typos` v1.45.2 binary)\n- [x] Docs and steering files updated in this PR — no \\\"I'll do it after\\\"\n  - New: `docs/ci-automation.md`\n  - Updated: `docs/sink.md` (workflow + config registry rows), `docs/security-ci.md` (Dependabot link), `README.md` (badges)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A\n- [x] \\`workflow-state.md\\` updated if a stage changed — N/A\n- [x] Examples in \\`examples/\\` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **Dependabot first run** will likely open multiple PRs next Monday once GitHub registers the config. Expect 1-2 actions PRs and 0-1 npm PR depending on what's outdated.\n- **PR-title check** scoped to `pull_request_target` so the action only sees the title, not the PR contents — safe for forks.\n- **typos config decision:** `locale` is intentionally **not** locked. Repo mixes en-us / en-gb spellings across documents; default typos behaviour is permissive on US/UK splits and only flags actual typos. Adopters who want strict locale enforcement should add the locale and run a one-shot rewrite — documented in `docs/ci-automation.md`.\n- **Action SHAs** for the new actions resolved fresh:\n  - \\`amannn/action-semantic-pull-request@48f256284bd46cdaab1048c3721360e808335d50\\` # v6.1.1\n  - \\`crate-ci/typos@7c572958218557a3272c2d6719629443b5cc26fd\\` # v1.45.2\n  - \\`actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd\\` # v6.0.2 (already pinned in #56)\n\n## Test plan\n\n- [ ] CI: \\`Verify\\`, \\`actionlint\\`, \\`zizmor\\`, \\`gitleaks\\`, \\`typos\\`, \\`pr-title\\` all green on this PR\n- [ ] PR title itself passes the Conventional Commits check (it does — \\`chore(ci): ...\\`)\n- [ ] After merge: badges appear in README on the GitHub home page\n- [ ] After merge: Dependabot opens its first PR next Monday morning UTC\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    "created_at": "2026-04-28T21:51:32Z",
    "updated_at": "2026-04-28T22:00:59Z",
    "closed_at": "2026-04-28T22:00:56Z",
    "merged_at": "2026-04-28T22:00:56Z",
    "merge_commit_sha": "f914e46bfa548bdaad4e9d2df9a4c329afd00737",
    "assignees": [],
    "requested_reviewers": [],
    "requested_teams": [],
    "labels": [],
    "milestone": null,
    "draft": false,
    "commits_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60/commits",
    "review_comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60/comments",
    "review_comment_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}",
    "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/comments",
    "statuses_url": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/21bfebfc8a1f37e11ada910fbc803b11684242cb",
    "head": {
      "label": "Luis85:chore/ci-automation",
      "ref": "chore/ci-automation",
      "sha": "21bfebfc8a1f37e11ada910fbc803b11684242cb",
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
      "sha": "fbd10c791ee8730dfc3018c4d5f8860a83746070",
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
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60"
      },
      "html": {
        "href": "https://github.com/Luis85/agentic-workflow/pull/60"
      },
      "issue": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60"
      },
      "comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/comments"
      },
      "review_comments": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60/comments"
      },
      "review_comment": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments{/number}"
      },
      "commits": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60/commits"
      },
      "statuses": {
        "href": "https://api.github.com/repos/Luis85/agentic-workflow/statuses/21bfebfc8a1f37e11ada910fbc803b11684242cb"
      }
    },
    "author_association": "OWNER",
    "auto_merge": null,
    "assignee": null,
    "active_lock_reason": null,
    "commits": 3,
    "changed_files": 9,
    "additions": 281,
    "deletions": 4
  },
  "comments": [],
  "events": [
    {
      "id": 24967190951,
      "node_id": "HRDE_lADOSNUxQM8AAAABAxG94s8AAAAF0CkZpw",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967190951",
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
      "created_at": "2026-04-28T22:00:59Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
        "id": 4346461666,
        "node_id": "PR_kwDOSNUxQM7WgJ4n",
        "number": 60,
        "title": "chore(ci): add dependabot, PR-title lint, typos, README badges",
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
        "comments": 0,
        "created_at": "2026-04-28T21:51:32Z",
        "updated_at": "2026-04-28T22:00:59Z",
        "closed_at": "2026-04-28T22:00:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/60.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/60.patch",
          "merged_at": "2026-04-28T22:00:56Z"
        },
        "body": "## What does this PR do?\n\nAdds three CI automations + visibility surface that pair with the security gates landed in #56:\n\n| Addition | What it enforces |\n| --- | --- |\n| **`.github/dependabot.yml`** | Weekly bumps for pinned GitHub Actions and npm dev-dependencies. Closes the SHA-pin policy loop from #56. |\n| **`.github/workflows/pr-title.yml`** | Conventional Commits validator (`feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `revert`). Runs as `pull_request_target` so external contributors are validated without write tokens. |\n| **`.github/workflows/typos.yml` + `_typos.toml`** | Repo-wide spell check; ignore-regex covers trace-ID identifiers, allowlist covers project terms and intentional non-words. |\n| **README badges row** | Verify · gitleaks · typos · zizmor — visible CI health on the repo home page. |\n\n### Dropped from the bundle: markdownlint\n\n`markdownlint-cli2` was scoped but pulled out — existing artefact templates produce ~2000 findings on first run, dominated by table-pipe-spacing (`MD060`), heading rules around H1 placeholders (`MD025`), and fenced-code language tags (`MD040`). Adding it as-is would either spam CI or require disabling so many rules that the check becomes a no-op. Tracked as a follow-up that should land as a dedicated cleanup PR. Rationale captured in [`docs/ci-automation.md`](../blob/chore/ci-automation/docs/ci-automation.md#why-not-markdownlint-yet).\n\n### Real typo fix included\n\nWhile iterating on `_typos.toml`, the new check surfaced a real defect: `browseable` → `browsable` in `docs/daily-reviews/README.md` (3 instances). Fix is in this PR — meta-validation that the gate works.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow / config file is independent. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] typos pass locally with the new config (verified with `crate-ci/typos` v1.45.2 binary)\n- [x] Docs and steering files updated in this PR — no \\\"I'll do it after\\\"\n  - New: `docs/ci-automation.md`\n  - Updated: `docs/sink.md` (workflow + config registry rows), `docs/security-ci.md` (Dependabot link), `README.md` (badges)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A\n- [x] \\`workflow-state.md\\` updated if a stage changed — N/A\n- [x] Examples in \\`examples/\\` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **Dependabot first run** will likely open multiple PRs next Monday once GitHub registers the config. Expect 1-2 actions PRs and 0-1 npm PR depending on what's outdated.\n- **PR-title check** scoped to `pull_request_target` so the action only sees the title, not the PR contents — safe for forks.\n- **typos config decision:** `locale` is intentionally **not** locked. Repo mixes en-us / en-gb spellings across documents; default typos behaviour is permissive on US/UK splits and only flags actual typos. Adopters who want strict locale enforcement should add the locale and run a one-shot rewrite — documented in `docs/ci-automation.md`.\n- **Action SHAs** for the new actions resolved fresh:\n  - \\`amannn/action-semantic-pull-request@48f256284bd46cdaab1048c3721360e808335d50\\` # v6.1.1\n  - \\`crate-ci/typos@7c572958218557a3272c2d6719629443b5cc26fd\\` # v1.45.2\n  - \\`actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd\\` # v6.0.2 (already pinned in #56)\n\n## Test plan\n\n- [ ] CI: \\`Verify\\`, \\`actionlint\\`, \\`zizmor\\`, \\`gitleaks\\`, \\`typos\\`, \\`pr-title\\` all green on this PR\n- [ ] PR title itself passes the Conventional Commits check (it does — \\`chore(ci): ...\\`)\n- [ ] After merge: badges appear in README on the GitHub home page\n- [ ] After merge: Dependabot opens its first PR next Monday morning UTC\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24967189808,
      "node_id": "CE_lADOSNUxQM8AAAABAxG94s8AAAAF0CkVMA",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967189808",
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
      "created_at": "2026-04-28T22:00:56Z",
      "state_reason": null,
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
        "id": 4346461666,
        "node_id": "PR_kwDOSNUxQM7WgJ4n",
        "number": 60,
        "title": "chore(ci): add dependabot, PR-title lint, typos, README badges",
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
        "comments": 0,
        "created_at": "2026-04-28T21:51:32Z",
        "updated_at": "2026-04-28T22:00:59Z",
        "closed_at": "2026-04-28T22:00:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/60.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/60.patch",
          "merged_at": "2026-04-28T22:00:56Z"
        },
        "body": "## What does this PR do?\n\nAdds three CI automations + visibility surface that pair with the security gates landed in #56:\n\n| Addition | What it enforces |\n| --- | --- |\n| **`.github/dependabot.yml`** | Weekly bumps for pinned GitHub Actions and npm dev-dependencies. Closes the SHA-pin policy loop from #56. |\n| **`.github/workflows/pr-title.yml`** | Conventional Commits validator (`feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `revert`). Runs as `pull_request_target` so external contributors are validated without write tokens. |\n| **`.github/workflows/typos.yml` + `_typos.toml`** | Repo-wide spell check; ignore-regex covers trace-ID identifiers, allowlist covers project terms and intentional non-words. |\n| **README badges row** | Verify · gitleaks · typos · zizmor — visible CI health on the repo home page. |\n\n### Dropped from the bundle: markdownlint\n\n`markdownlint-cli2` was scoped but pulled out — existing artefact templates produce ~2000 findings on first run, dominated by table-pipe-spacing (`MD060`), heading rules around H1 placeholders (`MD025`), and fenced-code language tags (`MD040`). Adding it as-is would either spam CI or require disabling so many rules that the check becomes a no-op. Tracked as a follow-up that should land as a dedicated cleanup PR. Rationale captured in [`docs/ci-automation.md`](../blob/chore/ci-automation/docs/ci-automation.md#why-not-markdownlint-yet).\n\n### Real typo fix included\n\nWhile iterating on `_typos.toml`, the new check surfaced a real defect: `browseable` → `browsable` in `docs/daily-reviews/README.md` (3 instances). Fix is in this PR — meta-validation that the gate works.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow / config file is independent. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] typos pass locally with the new config (verified with `crate-ci/typos` v1.45.2 binary)\n- [x] Docs and steering files updated in this PR — no \\\"I'll do it after\\\"\n  - New: `docs/ci-automation.md`\n  - Updated: `docs/sink.md` (workflow + config registry rows), `docs/security-ci.md` (Dependabot link), `README.md` (badges)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A\n- [x] \\`workflow-state.md\\` updated if a stage changed — N/A\n- [x] Examples in \\`examples/\\` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **Dependabot first run** will likely open multiple PRs next Monday once GitHub registers the config. Expect 1-2 actions PRs and 0-1 npm PR depending on what's outdated.\n- **PR-title check** scoped to `pull_request_target` so the action only sees the title, not the PR contents — safe for forks.\n- **typos config decision:** `locale` is intentionally **not** locked. Repo mixes en-us / en-gb spellings across documents; default typos behaviour is permissive on US/UK splits and only flags actual typos. Adopters who want strict locale enforcement should add the locale and run a one-shot rewrite — documented in `docs/ci-automation.md`.\n- **Action SHAs** for the new actions resolved fresh:\n  - \\`amannn/action-semantic-pull-request@48f256284bd46cdaab1048c3721360e808335d50\\` # v6.1.1\n  - \\`crate-ci/typos@7c572958218557a3272c2d6719629443b5cc26fd\\` # v1.45.2\n  - \\`actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd\\` # v6.0.2 (already pinned in #56)\n\n## Test plan\n\n- [ ] CI: \\`Verify\\`, \\`actionlint\\`, \\`zizmor\\`, \\`gitleaks\\`, \\`typos\\`, \\`pr-title\\` all green on this PR\n- [ ] PR title itself passes the Conventional Commits check (it does — \\`chore(ci): ...\\`)\n- [ ] After merge: badges appear in README on the GitHub home page\n- [ ] After merge: Dependabot opens its first PR next Monday morning UTC\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    },
    {
      "id": 24967189754,
      "node_id": "ME_lADOSNUxQM8AAAABAxG94s8AAAAF0CkU-g",
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/events/24967189754",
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
      "commit_id": "f914e46bfa548bdaad4e9d2df9a4c329afd00737",
      "commit_url": "https://api.github.com/repos/Luis85/agentic-workflow/commits/f914e46bfa548bdaad4e9d2df9a4c329afd00737",
      "created_at": "2026-04-28T22:00:56Z",
      "issue": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60",
        "repository_url": "https://api.github.com/repos/Luis85/agentic-workflow",
        "labels_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/labels{/name}",
        "comments_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/comments",
        "events_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/events",
        "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
        "id": 4346461666,
        "node_id": "PR_kwDOSNUxQM7WgJ4n",
        "number": 60,
        "title": "chore(ci): add dependabot, PR-title lint, typos, README badges",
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
        "comments": 0,
        "created_at": "2026-04-28T21:51:32Z",
        "updated_at": "2026-04-28T22:00:59Z",
        "closed_at": "2026-04-28T22:00:56Z",
        "assignee": null,
        "author_association": "OWNER",
        "active_lock_reason": null,
        "draft": false,
        "pull_request": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
          "html_url": "https://github.com/Luis85/agentic-workflow/pull/60",
          "diff_url": "https://github.com/Luis85/agentic-workflow/pull/60.diff",
          "patch_url": "https://github.com/Luis85/agentic-workflow/pull/60.patch",
          "merged_at": "2026-04-28T22:00:56Z"
        },
        "body": "## What does this PR do?\n\nAdds three CI automations + visibility surface that pair with the security gates landed in #56:\n\n| Addition | What it enforces |\n| --- | --- |\n| **`.github/dependabot.yml`** | Weekly bumps for pinned GitHub Actions and npm dev-dependencies. Closes the SHA-pin policy loop from #56. |\n| **`.github/workflows/pr-title.yml`** | Conventional Commits validator (`feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `revert`). Runs as `pull_request_target` so external contributors are validated without write tokens. |\n| **`.github/workflows/typos.yml` + `_typos.toml`** | Repo-wide spell check; ignore-regex covers trace-ID identifiers, allowlist covers project terms and intentional non-words. |\n| **README badges row** | Verify · gitleaks · typos · zizmor — visible CI health on the repo home page. |\n\n### Dropped from the bundle: markdownlint\n\n`markdownlint-cli2` was scoped but pulled out — existing artefact templates produce ~2000 findings on first run, dominated by table-pipe-spacing (`MD060`), heading rules around H1 placeholders (`MD025`), and fenced-code language tags (`MD040`). Adding it as-is would either spam CI or require disabling so many rules that the check becomes a no-op. Tracked as a follow-up that should land as a dedicated cleanup PR. Rationale captured in [`docs/ci-automation.md`](../blob/chore/ci-automation/docs/ci-automation.md#why-not-markdownlint-yet).\n\n### Real typo fix included\n\nWhile iterating on `_typos.toml`, the new check surfaced a real defect: `browseable` → `browsable` in `docs/daily-reviews/README.md` (3 instances). Fix is in this PR — meta-validation that the gate works.\n\n## Type of change\n\n- [x] Workflow / process change (requires ADR if irreversible)\n\n> Reversible: each workflow / config file is independent. No ADR filed.\n\n## Checklist\n\n- [x] `npm run verify` gate is green locally\n- [x] typos pass locally with the new config (verified with `crate-ci/typos` v1.45.2 binary)\n- [x] Docs and steering files updated in this PR — no \\\"I'll do it after\\\"\n  - New: `docs/ci-automation.md`\n  - Updated: `docs/sink.md` (workflow + config registry rows), `docs/security-ci.md` (Dependabot link), `README.md` (badges)\n- [x] Product page updated or explicitly marked unaffected (`sites/index.html`) — unaffected\n- [x] ADR filed if this is an irreversible architectural decision — N/A\n- [x] \\`workflow-state.md\\` updated if a stage changed — N/A\n- [x] Examples in \\`examples/\\` updated or noted as unaffected — unaffected\n\n## Notes for reviewer\n\n- **Dependabot first run** will likely open multiple PRs next Monday once GitHub registers the config. Expect 1-2 actions PRs and 0-1 npm PR depending on what's outdated.\n- **PR-title check** scoped to `pull_request_target` so the action only sees the title, not the PR contents — safe for forks.\n- **typos config decision:** `locale` is intentionally **not** locked. Repo mixes en-us / en-gb spellings across documents; default typos behaviour is permissive on US/UK splits and only flags actual typos. Adopters who want strict locale enforcement should add the locale and run a one-shot rewrite — documented in `docs/ci-automation.md`.\n- **Action SHAs** for the new actions resolved fresh:\n  - \\`amannn/action-semantic-pull-request@48f256284bd46cdaab1048c3721360e808335d50\\` # v6.1.1\n  - \\`crate-ci/typos@7c572958218557a3272c2d6719629443b5cc26fd\\` # v1.45.2\n  - \\`actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd\\` # v6.0.2 (already pinned in #56)\n\n## Test plan\n\n- [ ] CI: \\`Verify\\`, \\`actionlint\\`, \\`zizmor\\`, \\`gitleaks\\`, \\`typos\\`, \\`pr-title\\` all green on this PR\n- [ ] PR title itself passes the Conventional Commits check (it does — \\`chore(ci): ...\\`)\n- [ ] After merge: badges appear in README on the GitHub home page\n- [ ] After merge: Dependabot opens its first PR next Monday morning UTC\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
        "reactions": {
          "url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/reactions",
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
        "timeline_url": "https://api.github.com/repos/Luis85/agentic-workflow/issues/60/timeline",
        "performed_via_github_app": null,
        "state_reason": null
      },
      "performed_via_github_app": null
    }
  ],
  "reviews": [
    {
      "id": 4192719763,
      "node_id": "PRR_kwDOSNUxQM7559OT",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "",
      "state": "COMMENTED",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/60#pullrequestreview-4192719763",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
      "author_association": "NONE",
      "_links": {
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/60#pullrequestreview-4192719763"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60"
        }
      },
      "submitted_at": "2026-04-28T21:51:56Z",
      "commit_id": "4847d573db68f9c435a5473754ad60343eccfb15"
    }
  ],
  "reviewComments": [
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440275",
      "pull_request_review_id": 4192719763,
      "id": 3157440275,
      "node_id": "PRRC_kwDOSNUxQM68MrcT",
      "diff_hunk": "@@ -0,0 +1,40 @@\n+name: pr-title\n+\n+on:\n+  pull_request_target:\n+    types:\n+      - opened\n+      - edited\n+      - reopened\n+      - synchronize",
      "path": ".github/workflows/pr-title.yml",
      "commit_id": "21bfebfc8a1f37e11ada910fbc803b11684242cb",
      "original_commit_id": "4847d573db68f9c435a5473754ad60343eccfb15",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\nuse of fundamentally insecure workflow trigger\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/33)",
      "created_at": "2026-04-28T21:51:55Z",
      "updated_at": "2026-04-28T21:51:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440275",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440275"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440275"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440275/reactions",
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
      "start_line": 7,
      "original_start_line": 3,
      "start_side": "RIGHT",
      "line": 13,
      "original_line": 9,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 9,
      "position": 13,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440289",
      "pull_request_review_id": 4192719763,
      "id": 3157440289,
      "node_id": "PRRC_kwDOSNUxQM68Mrch",
      "diff_hunk": "@@ -0,0 +1,46 @@\n+version: 2\n+\n+updates:\n+  # GitHub Actions — keep SHA pins fresh\n+  - package-ecosystem: github-actions",
      "path": ".github/dependabot.yml",
      "commit_id": "21bfebfc8a1f37e11ada910fbc803b11684242cb",
      "original_commit_id": "4847d573db68f9c435a5473754ad60343eccfb15",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\ninsufficient cooldown in Dependabot updates\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/31)",
      "created_at": "2026-04-28T21:51:56Z",
      "updated_at": "2026-04-28T21:51:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440289",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440289"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440289"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440289/reactions",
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
      "line": 5,
      "original_line": 5,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 5,
      "position": 5,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440291",
      "pull_request_review_id": 4192719763,
      "id": 3157440291,
      "node_id": "PRRC_kwDOSNUxQM68Mrcj",
      "diff_hunk": "@@ -0,0 +1,46 @@\n+version: 2\n+\n+updates:\n+  # GitHub Actions — keep SHA pins fresh\n+  - package-ecosystem: github-actions\n+    directory: /\n+    schedule:\n+      interval: weekly\n+      day: monday\n+      time: \"06:00\"\n+      timezone: Etc/UTC\n+    open-pull-requests-limit: 5\n+    commit-message:\n+      prefix: chore\n+      include: scope\n+    labels:\n+      - area:ci\n+      - dependencies\n+    groups:\n+      actions-minor-and-patch:\n+        update-types:\n+          - minor\n+          - patch\n+\n+  # npm — verify-gate tooling\n+  - package-ecosystem: npm",
      "path": ".github/dependabot.yml",
      "commit_id": "21bfebfc8a1f37e11ada910fbc803b11684242cb",
      "original_commit_id": "4847d573db68f9c435a5473754ad60343eccfb15",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\ninsufficient cooldown in Dependabot updates\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/32)",
      "created_at": "2026-04-28T21:51:56Z",
      "updated_at": "2026-04-28T21:51:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440291",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440291"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440291"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440291/reactions",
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
      "line": 33,
      "original_line": 26,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 26,
      "position": 33,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440304",
      "pull_request_review_id": 4192719763,
      "id": 3157440304,
      "node_id": "PRRC_kwDOSNUxQM68Mrcw",
      "diff_hunk": "@@ -0,0 +1,40 @@\n+name: pr-title\n+\n+on:\n+  pull_request_target:\n+    types:\n+      - opened\n+      - edited\n+      - reopened\n+      - synchronize",
      "path": ".github/workflows/pr-title.yml",
      "commit_id": "21bfebfc8a1f37e11ada910fbc803b11684242cb",
      "original_commit_id": "4847d573db68f9c435a5473754ad60343eccfb15",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\ninsufficient job-level concurrency limits\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/35)",
      "created_at": "2026-04-28T21:51:56Z",
      "updated_at": "2026-04-28T21:51:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440304",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440304"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440304"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440304/reactions",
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
      "start_line": 7,
      "original_start_line": 3,
      "start_side": "RIGHT",
      "line": 13,
      "original_line": 9,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 9,
      "position": 13,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440312",
      "pull_request_review_id": 4192719763,
      "id": 3157440312,
      "node_id": "PRRC_kwDOSNUxQM68Mrc4",
      "diff_hunk": "@@ -0,0 +1,40 @@\n+name: pr-title\n+\n+on:\n+  pull_request_target:\n+    types:\n+      - opened\n+      - edited\n+      - reopened\n+      - synchronize\n+\n+permissions:\n+  pull-requests: read",
      "path": ".github/workflows/pr-title.yml",
      "commit_id": "21bfebfc8a1f37e11ada910fbc803b11684242cb",
      "original_commit_id": "4847d573db68f9c435a5473754ad60343eccfb15",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\npermissions without explanatory comments\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/34)",
      "created_at": "2026-04-28T21:51:56Z",
      "updated_at": "2026-04-28T21:51:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440312",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440312"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440312"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440312/reactions",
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
      "line": 23,
      "original_line": 12,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 12,
      "position": 23,
      "subject_type": "line"
    },
    {
      "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440319",
      "pull_request_review_id": 4192719763,
      "id": 3157440319,
      "node_id": "PRRC_kwDOSNUxQM68Mrc_",
      "diff_hunk": "@@ -0,0 +1,23 @@\n+name: typos\n+\n+on:\n+  pull_request:\n+  push:\n+    branches:\n+      - main",
      "path": ".github/workflows/typos.yml",
      "commit_id": "21bfebfc8a1f37e11ada910fbc803b11684242cb",
      "original_commit_id": "4847d573db68f9c435a5473754ad60343eccfb15",
      "user": {
        "login": "github-advanced-security[bot]",
        "id": 62310815,
        "node_id": "MDM6Qm90NjIzMTA4MTU=",
        "avatar_url": "https://avatars.githubusercontent.com/in/57789?v=4",
        "gravatar_id": "",
        "url": "https://api.github.com/users/github-advanced-security%5Bbot%5D",
        "html_url": "https://github.com/apps/github-advanced-security",
        "followers_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/followers",
        "following_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/following{/other_user}",
        "gists_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/gists{/gist_id}",
        "starred_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/starred{/owner}{/repo}",
        "subscriptions_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/subscriptions",
        "organizations_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/orgs",
        "repos_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/repos",
        "events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/events{/privacy}",
        "received_events_url": "https://api.github.com/users/github-advanced-security%5Bbot%5D/received_events",
        "type": "Bot",
        "user_view_type": "public",
        "site_admin": false
      },
      "body": "## zizmor / \n\ninsufficient job-level concurrency limits\n\n[Show more details](https://github.com/Luis85/agentic-workflow/security/code-scanning/36)",
      "created_at": "2026-04-28T21:51:56Z",
      "updated_at": "2026-04-28T21:51:56Z",
      "html_url": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440319",
      "pull_request_url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60",
      "_links": {
        "self": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440319"
        },
        "html": {
          "href": "https://github.com/Luis85/agentic-workflow/pull/60#discussion_r3157440319"
        },
        "pull_request": {
          "href": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/60"
        }
      },
      "reactions": {
        "url": "https://api.github.com/repos/Luis85/agentic-workflow/pulls/comments/3157440319/reactions",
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
      "start_line": 3,
      "original_start_line": 3,
      "start_side": "RIGHT",
      "line": 7,
      "original_line": 7,
      "side": "RIGHT",
      "author_association": "NONE",
      "original_position": 7,
      "position": 7,
      "subject_type": "line"
    }
  ]
}
```

</details>
