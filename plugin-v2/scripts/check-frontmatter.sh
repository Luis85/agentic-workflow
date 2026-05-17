#!/usr/bin/env bash
# scripts/check-frontmatter.sh — presence-and-shape sanity floor (A1, A2, A3).
# Full schema coverage lives in the parent repo's `npm run check:frontmatter`.
# See ../docs/automation-spec.md §A for the contract.

set -e
cd "$(dirname "$0")/.."

scan_dirs=(agents skills commands templates docs examples memory)
failed=0

has_frontmatter() {
  # First line MUST be `---`; the next `---` MUST appear within the first 200 lines.
  local file="$1"
  awk 'NR==1 && $0 != "---" { exit 1 }
       NR>1 && NR<=200 && $0 == "---" { found=1; exit }
       END { exit (found ? 0 : 1) }' "$file"
}

# Extract a frontmatter scalar field — empty string if not found.
fm_field() {
  local file="$1"
  local key="$2"
  awk -v k="$key" '
    NR==1 && $0 == "---" { in_fm=1; next }
    in_fm && $0 == "---" { exit }
    in_fm {
      if ($0 ~ "^" k ":") {
        sub("^" k ":[[:space:]]*", "")
        gsub(/^["'\''[:space:]]+|["'\''[:space:]]+$/, "")
        print
        exit
      }
    }
  ' "$file"
}

for dir in "${scan_dirs[@]}"; do
  [ -d "$dir" ] || continue
  while IFS= read -r -d '' file; do
    # Skip shared reference docs and convention READMEs that intentionally lack frontmatter.
    case "$file" in
      */_shared/*) continue ;;
    esac
    if ! has_frontmatter "$file"; then
      echo "$file: missing YAML frontmatter block"
      failed=1
      continue
    fi

    # README files: folder: must match path; entry_point: true required.
    base=$(basename "$file")
    if [ "$base" = "README.md" ]; then
      rel_dir=$(dirname "$file")
      expected="plugin-v2/${rel_dir#./}"
      expected="${expected%/}"
      declared=$(fm_field "$file" "folder")
      if [ -z "$declared" ]; then
        echo "$file: README missing 'folder:' frontmatter key"
        failed=1
      elif [ "$declared" != "$expected" ]; then
        echo "$file: README folder mismatch — declared '$declared', expected '$expected'"
        failed=1
      fi
      entry=$(fm_field "$file" "entry_point")
      if [ "$entry" != "true" ]; then
        echo "$file: README must declare 'entry_point: true' (got '$entry')"
        failed=1
      fi
    fi
  done < <(find "$dir" -name '*.md' -type f -print0)
done

if [ $failed -ne 0 ]; then
  echo "check-frontmatter: FAIL"
  exit 1
fi
echo "check-frontmatter: ok"
