---
name: specorator-onboard
description: Create the guided 5-issue onboarding series in the active GitHub repo. Idempotent — skips creation if the series already exists. Triggered by /specorator:onboard or equivalent install hook.
argument-hint: "[--force]"
---

# Specorator Onboarding

Create a set of five pre-seeded GitHub issues that walk a new Specorator user through the core workflow using real practice — not documentation.

## Preconditions

Before creating any issues, verify:

1. **GitHub remote exists:**
   ```bash
   git remote get-url origin
   ```
   If this fails or returns empty, stop and print:
   > Onboarding skipped: no GitHub remote found. Add a GitHub remote and re-run `/specorator:onboard`.

2. **`gh` auth is active:**
   ```bash
   gh auth status
   ```
   If this fails, stop and print:
   > Onboarding skipped: `gh` is not authenticated. Run `gh auth login` and re-run `/specorator:onboard`.

3. **Required labels exist.** Check for `good first issue`, `status:draft`, and `P2`:
   ```bash
   gh label list --json name --jq '.[].name'
   ```
   Create any missing labels before proceeding:
   ```bash
   gh label create "good first issue" --color "7057ff" --description "Good for newcomers" 2>/dev/null || true
   gh label create "status:draft" --color "C5DEF5" --description "Issue still being iterated on; not yet ready for /spec:start" 2>/dev/null || true
   gh label create "P2" --color "fbca04" --description "Important for next release" 2>/dev/null || true
   ```

## Idempotency guard

Search for an existing issue with the exact title of Issue 1 in the series:

```bash
gh issue list --state all --limit 200 --search "Create your first issue" --json number,title --jq '.[] | select(.title == "Create your first issue") | .number'
```

If a result is returned and `--force` was **not** passed, stop and print:
> Onboarding series already exists (issue #N). Pass `--force` to re-create it.

If `--force` is passed, close the existing series issues before re-creating. Search each of the five known titles individually so unrelated issues with the same labels are never touched:
```bash
for TITLE in \
  "Create your first issue" \
  "Triage: classify and prioritise" \
  "Break the issue down" \
  "Open a PR and enter the feedback loop" \
  "Accept and merge the PR"; do
  NUMBER=$(gh issue list --state open --limit 200 --json number,title \
    --jq ".[] | select(.title == \"$TITLE\") | .number")
  echo "$NUMBER" | grep -v '^$' | while read -r N; do gh issue close "$N"; done
done
```

## Issue series

Read each template from `templates/onboarding/` and create the issues in order. The body of each issue comes verbatim from the template file, with placeholder links resolved to real issue numbers after creation.

| # | Template file | Issue title |
|---|---|---|
| 1 | `templates/onboarding/01-create-your-first-issue.md` | `Create your first issue` |
| 2 | `templates/onboarding/02-triage-classify-and-prioritise.md` | `Triage: classify and prioritise` |
| 3 | `templates/onboarding/03-break-the-issue-down.md` | `Break the issue down` |
| 4 | `templates/onboarding/04-open-a-pr-and-enter-the-feedback-loop.md` | `Open a PR and enter the feedback loop` |
| 5 | `templates/onboarding/05-accept-and-merge-the-pr.md` | `Accept and merge the PR` |

### Creation loop

For each issue in order:

1. Read the template body:
   ```bash
   cat templates/onboarding/0N-<slug>.md
   ```

2. Create the issue:
   ```bash
   gh issue create \
     --title "<title>" \
     --body "$(cat templates/onboarding/0N-<slug>.md)" \
     --label "good first issue" \
     --label "status:draft" \
     --label "P2"
   ```

3. Record the created issue number.

### Link resolution

After all five issues are created, update each issue body to replace the `Next step` placeholder link with a full GitHub issue URL. The placeholder in each template is a Markdown link with an empty URL, e.g. `[Issue 2 — Triage: classify and prioritise]()`. Use `gh issue view --json url` to get the real URL and `sed` to substitute the placeholder:

```bash
# Issue 1 → 2 (also strips the stale auto-update note from the template)
BODY=$(gh issue view <issue1-number> --json body --jq '.body')
URL2=$(gh issue view <issue2-number> --json url --jq '.url')
UPDATED=$(echo "$BODY" \
  | sed "s|\[Issue 2 — Triage: classify and prioritise\]()|[Issue 2 — Triage: classify and prioritise](./$URL2)|" \
  | grep -v '> \*\*Note:\*\* The link above will be updated automatically')
gh issue edit <issue1-number> --body "$UPDATED"

# Issue 2 → 3
BODY=$(gh issue view <issue2-number> --json body --jq '.body')
URL3=$(gh issue view <issue3-number> --json url --jq '.url')
UPDATED=$(echo "$BODY" | sed "s|\[Issue 3 — Break the issue down\]()|[Issue 3 — Break the issue down](./$URL3)|")
gh issue edit <issue2-number> --body "$UPDATED"

# Issue 3 → 4
BODY=$(gh issue view <issue3-number> --json body --jq '.body')
URL4=$(gh issue view <issue4-number> --json url --jq '.url')
UPDATED=$(echo "$BODY" | sed "s|\[Issue 4 — Open a PR and enter the feedback loop\]()|[Issue 4 — Open a PR and enter the feedback loop](./$URL4)|")
gh issue edit <issue3-number> --body "$UPDATED"

# Issue 4 → 5
BODY=$(gh issue view <issue4-number> --json body --jq '.body')
URL5=$(gh issue view <issue5-number> --json url --jq '.url')
UPDATED=$(echo "$BODY" | sed "s|\[Issue 5 — Accept and merge the PR\]()|[Issue 5 — Accept and merge the PR](./$URL5)|")
gh issue edit <issue4-number> --body "$UPDATED"
```

Issue 5 has no next-step link to resolve.

## Output

After completing creation, print a summary:

```
Specorator onboarding series created:

  #N1 Create your first issue
  #N2 Triage: classify and prioritise
  #N3 Break the issue down
  #N4 Open a PR and enter the feedback loop
  #N5 Accept and merge the PR

Start at: <URL of issue N1>
```

## Do not

- Do not create issues if the preconditions are not met.
- Do not delete or overwrite existing issues unless `--force` is passed.
- Do not modify the template files in `templates/onboarding/`.
- Do not push commits or open PRs as part of this skill.
