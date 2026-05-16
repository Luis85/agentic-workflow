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

# Extract the tools: list. Supports both forms:
#   inline:  tools: [A, B, C]
#   block:   tools:
#              - A
#              - B
extract_tools() {
  awk '
    NR==1 && $0 == "---" { in_fm=1; next }
    in_fm && $0 == "---" { exit }

    # Reset block-collection when entering a new top-level key.
    in_fm && in_block && /^[A-Za-z_]/ && $0 !~ /^[[:space:]]*-/ {
      in_block=0
    }

    # Collect block-list items belonging to tools:.
    in_block && /^[[:space:]]*-[[:space:]]*/ {
      sub(/^[[:space:]]*-[[:space:]]*/, "")
      gsub(/^[[:space:]]+|[[:space:]]+$/, "")
      collected = collected " " $0
      next
    }

    in_fm && $0 ~ /^tools:/ {
      # Inline form: tools: [A, B] or tools: A, B (rare).
      line = $0
      sub(/^tools:[[:space:]]*/, "", line)
      gsub(/[\[\]]/, "", line)
      gsub(/,/, " ", line)
      gsub(/^[[:space:]]+|[[:space:]]+$/, "", line)
      if (length(line) > 0) {
        # Inline values present — print and exit.
        print line
        exit
      }
      # Empty after `tools:` → block form follows.
      in_block=1
      next
    }

    END {
      if (length(collected) > 0) {
        sub(/^[[:space:]]+/, "", collected)
        print collected
      }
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
