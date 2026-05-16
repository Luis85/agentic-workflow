#!/usr/bin/env bash
# scripts/check-iso8601.sh — ISO-8601 frontmatter timestamp validation (C5).
# Sweeps every `.md` file under agents/, skills/, commands/, templates/,
# examples/, docs/ for frontmatter datetime values. Each value MUST match:
#
#   YYYY-MM-DD                  (date only)
#   YYYY-MM-DDTHH:MM:SSZ        (datetime, UTC, colon form — Obsidian-parseable)
#   null                        (explicit absence)
#   <placeholder>               (template stub between angle brackets — allowed)
#
# Rejected:
#   T10-30-00Z                  (dash form belongs in filenames, never YAML values)
#   2026-1-5                    (non-zero-padded)
#   2026-01-05 10:00:00         (space separator instead of `T`)
#   1715846400                  (bare epoch / Unix time)
#
# See ../docs/automation-spec.md §C5 and ../docs/obsidian-enforcement.md §O2.

set -e
cd "$(dirname "$0")/.."

# Canonical timestamp keys per the spec. Other custom date keys generate a warning.
KNOWN_KEYS="created_at updated_at started_at ended_at synthesised_at reviewed_at proposed_at closed_at dedup_at brief_date activated_at archived_at captured_at refreshed_at rendered_at"

# Regexes: GNU grep -E (ERE). Anchor both ends.
DATE_RE='^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
DATETIME_RE='^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$'

scan_dirs=(agents skills commands templates examples docs)
failed=0

is_known_key() {
  case " $KNOWN_KEYS " in *" $1 "*) return 0 ;; *) return 1 ;; esac
}

for dir in "${scan_dirs[@]}"; do
  [ -d "$dir" ] || continue
  while IFS= read -r -d '' file; do
    awk -v file="$file" \
        -v known="$KNOWN_KEYS" \
        -v date_re="$DATE_RE" \
        -v dt_re="$DATETIME_RE" '
      BEGIN {
        n = split(known, ks, " ")
        for (i = 1; i <= n; i++) known_set[ks[i]] = 1
        # Keys whose name SUGGESTS a date but are not in the canonical set.
        # We only warn on these; we never fail.
        bad = 0
      }
      NR==1 && $0 == "---" { in_fm=1; next }
      in_fm && $0 == "---" { exit }
      in_fm {
        # Match `key: value` at top-level of frontmatter (column 1).
        if (match($0, /^[A-Za-z_][A-Za-z0-9_]*:[[:space:]]*/)) {
          key  = substr($0, 1, RLENGTH)
          val  = substr($0, RLENGTH + 1)
          # Strip the trailing `:` and whitespace off key.
          sub(/:[[:space:]]*$/, "", key)
          # Strip inline YAML comments and surrounding quotes/whitespace.
          sub(/[[:space:]]+#.*$/, "", val)
          gsub(/^[[:space:]"\047]+|[[:space:]"\047]+$/, "", val)

          # Only inspect entries that LOOK time-shaped, OR that have a known key.
          is_timekey = (key in known_set) || (key ~ /_at$/) || (key ~ /_date$/)
          if (!is_timekey) next

          # Skip placeholders (`<...>`), empties, and explicit null.
          if (val == "" || val == "null") next
          if (val ~ /^<[^>]+>$/) next
          # Skip an entire value containing a `<>` placeholder anywhere (e.g.
          # `<ISO-8601 timestamp | null>` style multi-token hint).
          if (val ~ /<.*>/) next

          # Validate.
          if (val ~ date_re) next
          if (val ~ dt_re)   next

          printf "%s:%d: %s: %s — expected YYYY-MM-DD or YYYY-MM-DDTHH:MM:SSZ\n", \
                 file, NR, key, val
          bad = 1
        }
      }
      END { exit (bad ? 1 : 0) }
    ' "$file" || failed=1
  done < <(find "$dir" -name '*.md' -type f -print0)
done

if [ $failed -ne 0 ]; then
  echo "check-iso8601: FAIL"
  exit 1
fi
echo "check-iso8601: ok"
