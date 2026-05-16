#!/usr/bin/env bash
# scripts/fix.sh — deterministic auto-fix harness (D4 + D5 subset).
# Strips trailing whitespace and ensures a final newline on every Markdown file.
# Never touches semantic content. Idempotent — a second run produces no diff.
# See ../docs/automation-spec.md §D for the full formatting contract.

set -e
cd "$(dirname "$0")/.."

touched=0

# D4 — strip trailing whitespace on Markdown.
while IFS= read -r -d '' f; do
  if grep -qE '[[:space:]]+$' "$f"; then
    sed -i 's/[[:space:]]\+$//' "$f"
    touched=$((touched + 1))
  fi
done < <(find . -name '*.md' \
  -not -path './node_modules/*' \
  -not -path './.git/*' \
  -type f -print0)

# D5 — ensure final newline.
while IFS= read -r -d '' f; do
  if [ -s "$f" ] && [ "$(tail -c1 "$f" | wc -l)" -eq 0 ]; then
    printf '\n' >> "$f"
    touched=$((touched + 1))
  fi
done < <(find . -name '*.md' \
  -not -path './node_modules/*' \
  -not -path './.git/*' \
  -type f -print0)

echo "fix.sh: touched $touched file(s); trailing whitespace stripped and final newlines ensured."
