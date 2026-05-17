#!/usr/bin/env bash
# scripts/check-goal-length.sh — body-length cap for goal artifacts.
#
# Goal definitions must stay focused. The body of every goal-state.md and
# session goal file is capped at 3500 characters (everything after the
# closing `---` of the frontmatter block; the frontmatter itself does not
# count). Falsifiable acceptance criteria + tight intent fit comfortably
# within this budget; bloat is a smell that the goal is doing too much.
#
# Scans:
#   - templates/goal-state-template.md
#   - templates/session-goal-template.md
#   - examples/**/goal-state.md
#   - examples/session-goal-example.md
#   - goals/<slug>/goal-state.md           (adopter live state, if present)
#   - session-goals/<slug>.md              (adopter live state, if present)
#
# See ../docs/automation-spec.md §G2 and ../skills/_shared/goal-state.md
# §"Body-length cap".

set -e
cd "$(dirname "$0")/.."

readonly CAP=3500

# Count characters in the body (everything after the closing `---` of the
# leading YAML frontmatter). Files without frontmatter count their whole body.
body_chars() {
  awk '
    NR==1 && $0=="---" { in_fm=1; next }
    in_fm && $0=="---" { in_fm=0; body=1; next }
    !in_fm && NR==1    { body=1 }
    body { total += length($0) + 1 }   # +1 for the newline that awk strips
    END { print total + 0 }
  ' "$1"
}

scan() {
  local pattern="$1"
  # shellcheck disable=SC2086 # word-splitting is intentional for glob
  ls -1 $pattern 2>/dev/null || true
}

mapfile -t targets < <(
  {
    scan 'templates/goal-state-template.md'
    scan 'templates/session-goal-template.md'
    find examples -name 'goal-state.md' 2>/dev/null
    scan 'examples/session-goal-example.md'
    find goals -maxdepth 2 -name 'goal-state.md' 2>/dev/null
    find session-goals -maxdepth 1 -name '*.md' -not -name 'README.md' 2>/dev/null
  } | sort -u
)

failed=0
for f in "${targets[@]}"; do
  [ -f "$f" ] || continue
  chars=$(body_chars "$f")
  if [ "$chars" -gt "$CAP" ]; then
    echo "FAIL: $f — body $chars chars exceeds cap of $CAP"
    failed=1
  fi
done

if [ "$failed" -ne 0 ]; then
  echo
  echo "Goal body length cap: $CAP characters (frontmatter excluded)."
  echo "Tighten the prose — bloat usually means the goal is doing too much."
  exit 1
fi

echo "check-goal-length: ${#targets[@]} file(s) within $CAP-char cap"
