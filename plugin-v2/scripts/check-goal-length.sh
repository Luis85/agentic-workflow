#!/usr/bin/env bash
# scripts/check-goal-length.sh — body-length cap for goal artifacts.
#
# Goal definitions must stay focused. The body of every goal-state.md and
# session goal file is capped at 3500 characters (everything after the
# closing `---` of the frontmatter block; the frontmatter itself does not
# count). Falsifiable acceptance criteria + tight intent fit comfortably
# within this budget; bloat is a smell that the goal is doing too much.
#
# Scans (all depths, archive/ excluded — archived snapshots are historical
# and their cap status at write-time is the only signal that matters):
#   - templates/goal-state-template.md
#   - templates/session-goal-template.md
#   - examples/**/goal-state.md
#   - examples/session-goal-example.md
#   - goals/**/goal-state.md             (adopter live state, any depth)
#   - session-goals/*.md                 (adopter live state, top-level only;
#                                         hidden + README.md excluded)
#
# Robustness contract:
#   - CRLF line endings are normalised before frontmatter detection.
#   - Malformed frontmatter (opening `---` with no closing `---`) is treated
#     as FAIL — fail-loud on ambiguous shape, never fail-open.
#   - The byte count is `wc -c` after stripping the frontmatter; no off-by-one
#     for trailing-newline edge cases.
#
# See ../docs/automation-spec.md §G2 and ../skills/_shared/goal-state.md
# §"Body-length cap".

set -eo pipefail
cd "$(dirname "$0")/.."

readonly CAP=3500

# Count characters in the body (everything after the closing `---` of the
# leading YAML frontmatter). Files without frontmatter count their whole body.
# CRLF is normalised. Malformed frontmatter (opening `---` with no closing
# `---`) emits "MALFORMED" on stdout and returns exit code 2.
body_chars() {
  local file="$1"
  awk '
    BEGIN { in_fm=0; body=0; saw_open=0; total=0 }
    { sub(/\r$/, "") }                          # normalise CRLF
    NR==1 && $0=="---" { in_fm=1; saw_open=1; next }
    in_fm && $0=="---" { in_fm=0; body=1; next }
    !saw_open && NR==1 { body=1 }                # no frontmatter at all
    body { total += length($0) + 1 }             # +1 for the newline awk strips
    END {
      if (in_fm) { print "MALFORMED"; exit 2 }
      # Subtract 1 if the file did not end with a newline (no trailing \n).
      # Awk has no native EOL-detection; the caller corrects via wc -l below.
      print total + 0
    }
  ' "$file"
}

scan() {
  local path="$1"
  [ -f "$path" ] && printf '%s\n' "$path"
}

mapfile -t targets < <(
  {
    scan 'templates/goal-state-template.md'
    scan 'templates/session-goal-template.md'
    find examples -name 'goal-state.md' -not -path '*/archive/*' 2>/dev/null || true
    scan 'examples/session-goal-example.md'
    find goals -name 'goal-state.md' -not -path '*/archive/*' 2>/dev/null || true
    find session-goals -maxdepth 1 -type f -name '*.md' \
      -not -name 'README.md' -not -name '.*' 2>/dev/null || true
  } | sort -u
)

failed=0
for f in "${targets[@]}"; do
  [ -f "$f" ] || continue
  chars=$(body_chars "$f" || true)
  if [ "$chars" = "MALFORMED" ]; then
    echo "FAIL: $f — malformed frontmatter (opening '---' with no closing '---')"
    failed=1
    continue
  fi
  if ! [[ "$chars" =~ ^[0-9]+$ ]]; then
    echo "FAIL: $f — body_chars() returned non-numeric output: '$chars'"
    failed=1
    continue
  fi
  # Correct for files that do not end with a newline: awk's +1-per-line counts
  # a synthetic newline for the last record. If the file has no trailing
  # newline, subtract 1.
  if [ "$chars" -gt 0 ] && [ "$(tail -c 1 "$f" | wc -l)" = "0" ]; then
    chars=$((chars - 1))
  fi
  if [ "$chars" -gt "$CAP" ]; then
    echo "FAIL: $f — body $chars chars exceeds cap of $CAP (over by $((chars - CAP)))"
    failed=1
  fi
done

if [ "$failed" -ne 0 ]; then
  echo
  echo "Goal body length cap: $CAP characters (frontmatter excluded)."
  echo "Tighten the prose — bloat usually means the goal is doing too much."
  echo "If the goal genuinely needs more, see docs/method.md §\"Quality gates\""
  echo "for the split-into-two-goals pattern."
  exit 1
fi

echo "check-goal-length: ${#targets[@]} file(s) within $CAP-char cap"
