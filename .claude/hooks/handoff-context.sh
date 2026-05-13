#!/usr/bin/env bash
# Handoff context — surface active workflow states at session start.
#
# Event: SessionStart (matcher: *)
# Behavior: advisory — prints active feature names + stages, exits 0.
# See docs/hooks.md#pack-5--handoff-context for contract, enable, and disable instructions.

set -euo pipefail

REPO_ROOT="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
SPECS_DIR="${REPO_ROOT}/specs"

if [ ! -d "$SPECS_DIR" ]; then
  exit 0
fi

# Find workflow-state.md files with status: active
active_states=()
while IFS= read -r -d '' state_file; do
  if grep -q "^status: active" "$state_file" 2>/dev/null; then
    active_states+=("$state_file")
  fi
done < <(find "$SPECS_DIR" -name "workflow-state.md" -print0 2>/dev/null)

if [ ${#active_states[@]} -eq 0 ]; then
  exit 0
fi

echo "[handoff-context] Active workflow(s) detected:"
for state_file in "${active_states[@]}"; do
  feature=$(grep "^feature:" "$state_file" 2>/dev/null | head -1 | sed 's/^feature: //' || echo "unknown")
  stage=$(grep "^current_stage:" "$state_file" 2>/dev/null | head -1 | sed 's/^current_stage: //' || echo "unknown")
  echo "  - $feature  (stage: $stage)  [$state_file]"
done
echo "[handoff-context] Read workflow-state.md before starting. See docs/specorator.md."

exit 0
