#!/usr/bin/env bash
# scripts/check-self-application.sh — self-application meta-check (G1).
#
# The plugin promises to run `/goal:run` against itself. A live run needs a
# Claude Code runtime; this script is the STATIC subset of that promise:
#
#   1. goals/ either doesn't exist or only holds live slugs (no stale demos).
#   2. Every templates/<name>-template.md has ≥ 1 matching example artifact.
#   3. Every locked-vocabulary token from docs/method.md §"Naming reference"
#      appears at least once in agents/, skills/, or commands/.
#   4. Every constitution article (I–X) appears in docs/non-negotiable-guarantees.md.
#   5. .claude-plugin/plugin.json declares a semver `version` field.
#
# INFO  — observational, no action.
# WARN  — advisory, does not block.
# FAIL  — non-zero exit; blocks the gate.
# See ../docs/automation-spec.md §G1.

set -e
cd "$(dirname "$0")/.."

fails=0

# --- 1. goals/ directory hygiene ---------------------------------------------

if [ -d goals ]; then
  # A live `goals/` under plugin-v2/ would be adopter state leaking into the
  # template. Empty is fine; only live slugs is fine; stale demos are not.
  stray=$(find goals -mindepth 1 -maxdepth 1 -type d -name 'hello-loop' -o -name 'demo*' 2>/dev/null || true)
  if [ -n "$stray" ]; then
    echo "WARN: plugin-v2/goals/ contains demo slugs — these belong under examples/, not goals/:"
    echo "$stray" | sed 's/^/  /'
  else
    echo "INFO: plugin-v2/goals/ exists; check by hand that every slug is a live goal."
  fi
else
  echo "INFO: plugin-v2/goals/ absent — clean template state."
fi

# --- 2. every template has ≥ 1 example artifact -------------------------------

# Map template basename → expected artifact filename(s) under examples/<slug>/.
# We scan recursively; the goal is at-least-one match, not a per-slug match.
templates_with_examples=0
templates_without_examples=0
for tpl in templates/*-template.md; do
  [ -f "$tpl" ] || continue
  base=$(basename "$tpl")
  # Strip the `-template` suffix to get the canonical artifact name.
  artifact="${base%-template.md}.md"

  # Some templates emit per-iteration timestamped files (observation, action-log,
  # action-spec, review). For those the artifact lives under a subfolder.
  hits=0
  case "$artifact" in
    observation.md)
      hits=$(find examples -path '*/observations/*.md' -type f 2>/dev/null | wc -l) ;;
    action-log.md)
      # Action logs: `<a-id>.md` under `actions/iter-<n>/`. Excludes the
      # `.spec.md` sibling (action-spec) and any `_index.md` fan-in artifact.
      hits=$(find examples -path '*/actions/*.md' -type f \
        -not -name '*.spec.md' -not -name '_index.md' 2>/dev/null | wc -l) ;;
    action-spec.md)
      # Action specs: `<a-id>.spec.md` under `actions/iter-<n>/`. Distinct
      # matcher from action-log so the gate cannot be silently satisfied by an
      # action-log file (the bug Codex flagged on cabbfa7).
      hits=$(find examples -path '*/actions/*.spec.md' -type f 2>/dev/null | wc -l) ;;
    review.md)
      hits=$(find examples -path '*/reviews/*.md' -type f 2>/dev/null | wc -l) ;;
    decision.md)
      # Decisions roll up to per-iteration `decisions.md` files (plural).
      hits=$(find examples -name 'decisions.md' -type f 2>/dev/null | wc -l) ;;
    session-goal.md)
      # The session-goal flow emits a single example sibling, not a folder.
      hits=$(find examples -name 'session-goal-example.md' -type f 2>/dev/null | wc -l) ;;
    lessons.md)
      # Lessons ship two worked examples: the single-file sibling and the
      # wiki-redirect-fix companion folder (closing-iteration variant).
      hits=$(find examples \( -name 'lessons-example.md' -o -path '*/wiki-redirect-fix/lessons.md' \) -type f 2>/dev/null | wc -l) ;;
    constitution-amendment.md)
      # Constitution amendments ship a single-file worked example sibling.
      hits=$(find examples -name 'constitution-amendment-example.md' -type f 2>/dev/null | wc -l) ;;
    goal-archive.md)
      # The goal-archive (portfolio index) example lives at examples/INDEX.md.
      hits=$(find examples -maxdepth 1 -name 'INDEX.md' -type f 2>/dev/null | wc -l) ;;
    health.md)
      # Per-goal observability snapshot — worked example sits under wiki-redirect-fix/.
      hits=$(find examples -path '*/wiki-redirect-fix/health.md' -type f 2>/dev/null | wc -l) ;;
    goal-card.md)
      # One-page auditor card — worked example sits under wiki-redirect-fix/.
      hits=$(find examples -path '*/wiki-redirect-fix/goal-card.md' -type f 2>/dev/null | wc -l) ;;
    observe-source-datasheet.md)
      # Per-source datasheets live one-per-source under sources/ (or
      # observe-source-datasheets/ in the worked example folder).
      hits=$(find examples -path '*/observe-source-datasheets/*-datasheet.md' -type f 2>/dev/null | wc -l) ;;
    acceptance-criteria.md)
      # Acceptance-criteria rewrite trail — worked example sits under wiki-redirect-fix/.
      hits=$(find examples -path '*/wiki-redirect-fix/acceptance-criteria.md' -type f 2>/dev/null | wc -l) ;;
    agent.md|skill.md)
      # Author scaffolds with no production-artifact equivalent under examples/.
      # These remain on the exemption list — they are scaffolds for plugin authors,
      # not per-goal artifacts an adopter ever writes by hand.
      hits=0 ;;
    *)
      hits=$(find examples -name "$artifact" -type f 2>/dev/null | wc -l) ;;
  esac

  if [ "$hits" -gt 0 ]; then
    templates_with_examples=$((templates_with_examples + 1))
  else
    templates_without_examples=$((templates_without_examples + 1))
    echo "WARN: template '$tpl' has no example artifact under examples/**"
  fi
done
echo "INFO: templates with examples: $templates_with_examples ; without: $templates_without_examples"

# --- 3. locked-vocabulary coverage -------------------------------------------

# Tokens extracted verbatim from docs/method.md §"Naming reference". A locked
# token that no shipped artifact references is dead vocabulary.
LOCKED_TOKENS=(
  "Goal Loop"
  "goal-loop"
  "goal-orchestrator"
  "observer"
  "orienter"
  "decider"
  "actor"
  "loop-reviewer"
  "goal-state.md"
  "brief.md"
  "/goal:"
  "observe"
  "orient"
  "decide"
  "act"
  "review-loop"
  "set-goal"
)

unreferenced=0
for token in "${LOCKED_TOKENS[@]}"; do
  if ! grep -rqF -- "$token" agents skills commands 2>/dev/null; then
    echo "WARN: locked vocabulary '$token' not referenced from agents/, skills/, or commands/"
    unreferenced=$((unreferenced + 1))
  fi
done
[ $unreferenced -eq 0 ] && echo "INFO: every locked-vocabulary token is referenced at least once."

# --- 4. constitution article coverage in non-negotiable-guarantees.md --------
#
# Missing-doc → FAIL (the doc is structural). Missing-article → WARN (the gap is
# real drift, but blocking the gate on it would couple this check too tightly
# to the wording of a separate document. Surface it; fix it in its own PR.)

guarantees_doc="docs/non-negotiable-guarantees.md"
if [ ! -f "$guarantees_doc" ]; then
  echo "FAIL: $guarantees_doc missing — required for constitution coverage check."
  fails=$((fails + 1))
else
  articles="I II III IV V VI VII VIII IX X"
  missing=""
  for art in $articles; do
    if ! grep -qE "Article ${art}([^IVX]|\$)" "$guarantees_doc"; then
      missing="$missing $art"
    fi
  done
  if [ -n "$missing" ]; then
    echo "WARN: $guarantees_doc does not cite constitution Article(s):${missing}"
  else
    echo "INFO: all ten constitution articles cited by $guarantees_doc."
  fi
fi

# --- 5. plugin.json version is semver ----------------------------------------

manifest=".claude-plugin/plugin.json"
if [ ! -f "$manifest" ]; then
  echo "FAIL: $manifest missing."
  fails=$((fails + 1))
else
  if command -v jq >/dev/null 2>&1; then
    version=$(jq -r '.version // empty' "$manifest")
  else
    version=$(awk -F'"' '/"version"[[:space:]]*:/ { print $4; exit }' "$manifest")
  fi
  if [ -z "$version" ]; then
    echo "FAIL: $manifest has no 'version' field."
    fails=$((fails + 1))
  elif ! echo "$version" | grep -qE '^[0-9]+\.[0-9]+\.[0-9]+([-+].+)?$'; then
    echo "FAIL: $manifest version '$version' is not semver (X.Y.Z)."
    fails=$((fails + 1))
  else
    echo "INFO: $manifest version = $version (semver ok)."
  fi
fi

# --- verdict ------------------------------------------------------------------

if [ $fails -ne 0 ]; then
  echo "check-self-application: FAIL ($fails error(s))"
  exit 1
fi
echo "check-self-application: ok"
