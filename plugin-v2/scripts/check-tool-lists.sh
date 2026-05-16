#!/usr/bin/env bash
# scripts/check-tool-lists.sh — tool-list discipline (B7 subset).
# Compares each agent's `tools:` frontmatter against the canonical roster pinned
# in ../agents/README.md and ../docs/tool-matrix.md. Set comparison only; order
# is not load-bearing.

set -e
cd "$(dirname "$0")/.."

# Canonical roster — keep in sync with ../docs/tool-matrix.md.
declare_canonical() {
  case "$1" in
    goal-orchestrator) echo "Read Grep Edit Write AskUserQuestion" ;;
    observer)          echo "Read Grep Write Bash WebFetch WebSearch" ;;
    orienter)          echo "Read Edit Write" ;;
    decider)           echo "Read Edit Write" ;;
    actor)             echo "Read Edit Write Bash" ;;
    loop-reviewer)     echo "Read Edit Write Grep" ;;
    goal-critic)       echo "Read Grep" ;;
    signal-deduper)    echo "Read Edit Write Grep" ;;
    risk-scout)        echo "Read Grep" ;;
    *)                 echo "" ;;
  esac
}

# Extract the tools: list. Supports either `tools: [A, B]` or block form.
extract_tools() {
  awk '
    NR==1 && $0 == "---" { in_fm=1; next }
    in_fm && $0 == "---" { exit }
    in_fm && $0 ~ /^tools:/ {
      sub(/^tools:[[:space:]]*/, "")
      gsub(/[\[\]]/, "")
      gsub(/,/, " ")
      print
      exit
    }
  ' "$1"
}

# Sort a whitespace-separated set into one normalised line.
normalise_set() {
  echo "$1" | tr ' ' '\n' | awk 'NF' | sort -u | tr '\n' ' ' | sed 's/[[:space:]]*$//'
}

failed=0
for f in agents/*.md; do
  [ -f "$f" ] || continue
  base=$(basename "$f" .md)
  [ "$base" = "README" ] && continue

  canonical=$(declare_canonical "$base")
  if [ -z "$canonical" ]; then
    echo "WARN: agent '$base' has no canonical-roster entry — update scripts/check-tool-lists.sh"
    continue
  fi

  declared=$(extract_tools "$f")
  if [ -z "$declared" ]; then
    echo "FAIL: $f missing 'tools:' frontmatter"
    failed=1
    continue
  fi

  declared_norm=$(normalise_set "$declared")
  canonical_norm=$(normalise_set "$canonical")

  if [ "$declared_norm" != "$canonical_norm" ]; then
    echo "FAIL: $f tool-list drift"
    echo "  declared : $declared_norm"
    echo "  canonical: $canonical_norm"
    failed=1
  fi
done

if [ $failed -ne 0 ]; then
  echo "check-tool-lists: FAIL"
  exit 1
fi
echo "check-tool-lists: ok"
