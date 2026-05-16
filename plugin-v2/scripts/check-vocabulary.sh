#!/usr/bin/env bash
# scripts/check-vocabulary.sh — locked-vocabulary sweep (B4).
# Forbidden-token list is the single source of truth for vocabulary drift.
# See ../docs/automation-spec.md §B4 and ../docs/method.md §"Naming reference".

set -e
cd "$(dirname "$0")/.."

FORBIDDEN=(
  "pending_actions"
  "act_approval"
  "closed_at:"
  "/goal:set"
  "current_phase: goal"
  "reversible: true"
  "reversible: false"
  "outcome: done"
  "outcome: failed"
  "outcome: skipped"
)

# Scopes that ship as plugin output. docs/ is excluded because automation-spec.md
# legitimately names the forbidden tokens to forbid them.
SCOPES=(agents skills commands templates examples memory)
existing=()
for s in "${SCOPES[@]}"; do
  [ -d "$s" ] && existing+=("$s")
done

failed=0
for token in "${FORBIDDEN[@]}"; do
  hits=$(grep -rn -F "$token" "${existing[@]}" 2>/dev/null | grep -v '\.git/' || true)
  # closed_at: is forbidden ON goal-state.md frontmatter, but the lessons artifact
  # legitimately uses it for its own closure timestamp. Allow lessons-template /
  # any lessons.md instance.
  if [ "$token" = "closed_at:" ]; then
    hits=$(echo "$hits" | grep -v 'lessons-template.md\|lessons.md' || true)
  fi
  if [ -n "$hits" ]; then
    echo "FAIL: forbidden token '$token' (locked vocabulary, see method.md §Naming reference):"
    echo "$hits"
    failed=1
  fi
done

if [ $failed -ne 0 ]; then
  echo "check-vocabulary: FAIL"
  exit 1
fi
echo "check-vocabulary: ok"
