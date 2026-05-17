#!/usr/bin/env bash
# scripts/check-obsidian.sh — Obsidian compliance subset (H/O2, O5, O8).
# Three quick rules; full eight-check H category lands in the follow-up PR.
# See ../docs/obsidian-enforcement.md for the full contract.

set -e
cd "$(dirname "$0")/.."

failed=0

# O2 (subset) — no dash-form datetimes in frontmatter under examples/.
# Filename-safe form (T10-30-00) belongs in filenames, never in YAML values.
if [ -d examples ]; then
  while IFS= read -r -d '' file; do
    in_fm=0
    line_no=0
    while IFS= read -r line; do
      line_no=$((line_no + 1))
      if [ $line_no -eq 1 ] && [ "$line" = "---" ]; then
        in_fm=1
        continue
      fi
      if [ $in_fm -eq 1 ] && [ "$line" = "---" ]; then
        break
      fi
      if [ $in_fm -eq 1 ] && echo "$line" | grep -qE '_at:.*T[0-9][0-9]-[0-9][0-9]-[0-9][0-9]Z?'; then
        echo "FAIL: $file:$line_no — dash-form datetime in frontmatter (O2): $line"
        failed=1
      fi
    done < "$file"
  done < <(find examples -name '*.md' -type f -print0)
fi

# O8 (subset) — tags: blocks in templates/ and examples/ MUST use goal-loop/ namespace.
for dir in templates examples; do
  [ -d "$dir" ] || continue
  while IFS= read -r -d '' file; do
    awk -v file="$file" '
      NR==1 && $0 == "---" { in_fm=1; next }
      in_fm && $0 == "---" { exit }
      in_fm && /^tags:/ {
        in_tags = 1
        # Inline form: tags: [a, b, c]
        if (match($0, /\[.*\]/)) {
          inline = substr($0, RSTART+1, RLENGTH-2)
          n = split(inline, items, /,[[:space:]]*/)
          for (i = 1; i <= n; i++) {
            t = items[i]
            gsub(/^[[:space:]"\047]+|[[:space:]"\047]+$/, "", t)
            if (t != "" && t !~ /^goal-loop\//) {
              print file ":" NR " — tag outside goal-loop/ namespace (O8): " t
              bad = 1
            }
          }
          in_tags = 0
        }
        next
      }
      in_fm && in_tags && /^[[:space:]]*-[[:space:]]/ {
        t = $0
        sub(/^[[:space:]]*-[[:space:]]*/, "", t)
        gsub(/^[[:space:]"\047]+|[[:space:]"\047]+$/, "", t)
        if (t != "" && t !~ /^goal-loop\//) {
          print file ":" NR " — tag outside goal-loop/ namespace (O8): " t
          bad = 1
        }
        next
      }
      in_fm && in_tags && /^[^[:space:]-]/ { in_tags = 0 }
      END { exit (bad ? 1 : 0) }
    ' "$file" || failed=1
  done < <(find "$dir" -name '*.md' -type f -print0)
done

# O5 (subset) — no [[wikilinks]] in templates/. Plugin emits Markdown links by policy.
# (Examples may demo Obsidian renderings, so they are out of scope here.)
if [ -d templates ]; then
  hits=$(grep -rn -E '\[\[[^]]+\]\]' templates/ 2>/dev/null || true)
  if [ -n "$hits" ]; then
    echo "FAIL: wikilink syntax in templates/ (O5 — plugin emits Markdown links):"
    echo "$hits"
    failed=1
  fi
fi

if [ $failed -ne 0 ]; then
  echo "check-obsidian: FAIL"
  exit 1
fi
echo "check-obsidian: ok"
