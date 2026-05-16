#!/usr/bin/env bash
# scripts/check-roster.sh — roster consistency (B2).
# Cross-checks the agent / skill / command rosters across:
#   .claude-plugin/plugin.json        — manifest (authoritative)
#   agents/README.md                  — agent index
#   skills/README.md                  — skill index
#   commands/goal/README.md           — command index
# Every roster MUST be set-equal to disk reality. Drift = FAIL.
# See ../docs/automation-spec.md §B2 and ../docs/method.md §"Naming reference".

set -e
cd "$(dirname "$0")/.."

failed=0

# --- helpers ------------------------------------------------------------------

# Read a manifest capabilities array via jq if available, fall back to grep.
read_manifest_array() {
  local key="$1" file=".claude-plugin/plugin.json"
  if command -v jq >/dev/null 2>&1; then
    jq -r ".capabilities.${key}[]?" "$file"
  else
    # Grep fallback: extract quoted strings from the capability array block.
    awk -v k="\"${key}\"" '
      $0 ~ k && /\[/ { in_arr=1; next }
      in_arr && /\]/ { in_arr=0; next }
      in_arr { gsub(/[ ,"\t]/, ""); if ($0 != "") print }
    ' "$file"
  fi
}

# Strip frontmatter + comments, extract markdown link targets [...](TARGET).
extract_md_link_targets() {
  awk '
    NR==1 && $0 == "---" { in_fm=1; next }
    in_fm && $0 == "---" { in_fm=0; next }
    in_fm { next }
    {
      while (match($0, /\]\([^)]+\)/)) {
        link = substr($0, RSTART+2, RLENGTH-3)
        print link
        $0 = substr($0, RSTART + RLENGTH)
      }
    }
  ' "$1"
}

# --- 1. agents/*.md disk ↔ manifest -------------------------------------------

disk_agents=$(find agents -maxdepth 1 -name '*.md' -type f \
  | grep -v '/README.md$' | sed 's|^agents/||' | sort)
manifest_agents=$(read_manifest_array agents | sed 's|^agents/||' | sort)

for a in $disk_agents; do
  if ! echo "$manifest_agents" | grep -qx "$a"; then
    echo "plugin.json: missing agent — '$a' on disk but not in capabilities.agents"
    failed=1
  fi
done
for a in $manifest_agents; do
  if ! echo "$disk_agents" | grep -qx "$a"; then
    echo "plugin.json: stale agent — capabilities.agents lists 'agents/$a' but file is missing"
    failed=1
  fi
done

# --- 2. skills/<name>/ disk ↔ manifest ----------------------------------------

disk_skills=$(find skills -mindepth 1 -maxdepth 1 -type d \
  | grep -v '/_shared$' | sed 's|^skills/||' | sort)
manifest_skills=$(read_manifest_array skills | sed 's|^skills/||' | sort)

for s in $disk_skills; do
  if ! echo "$manifest_skills" | grep -qx "$s"; then
    echo "plugin.json: missing skill — 'skills/$s/' on disk but not in capabilities.skills"
    failed=1
  fi
  if [ ! -f "skills/$s/SKILL.md" ]; then
    echo "skills/$s/: missing SKILL.md entry-point"
    failed=1
  fi
done
for s in $manifest_skills; do
  if ! echo "$disk_skills" | grep -qx "$s"; then
    echo "plugin.json: stale skill — capabilities.skills lists 'skills/$s' but folder is missing"
    failed=1
  fi
  if [ ! -f "skills/$s/SKILL.md" ]; then
    echo "plugin.json: stale skill — 'skills/$s' has no SKILL.md"
    failed=1
  fi
done

# --- 3. agents/README.md lists every agent on disk ----------------------------

agents_readme_targets=$(extract_md_link_targets agents/README.md \
  | grep -E '^[a-z-]+\.md$' | sort -u)
for a in $disk_agents; do
  if ! echo "$agents_readme_targets" | grep -qx "$a"; then
    echo "agents/README.md: missing roster entry for 'agents/$a'"
    failed=1
  fi
done

# --- 4. skills/README.md lists every skill on disk ----------------------------

skills_readme_targets=$(extract_md_link_targets skills/README.md \
  | grep -E '^[a-z-]+/SKILL\.md$' | sed 's|/SKILL\.md$||' | sort -u)
for s in $disk_skills; do
  if ! echo "$skills_readme_targets" | grep -qx "$s"; then
    echo "skills/README.md: missing roster entry for 'skills/$s/SKILL.md'"
    failed=1
  fi
done

# --- 5. commands/goal/README.md lists every command on disk -------------------

# Top-level /goal:* commands (under commands/goal/*.md) + cross-tool commands
# (commands/*.md). commands/goal/README.md MUST reference all goal commands;
# the cross-tool commands are surfaced via "See also" links.
disk_goal_cmds=$(find commands/goal -maxdepth 1 -name '*.md' -type f \
  | grep -v '/README.md$' | sed 's|^commands/goal/||' | sort)
disk_top_cmds=$(find commands -maxdepth 1 -name '*.md' -type f \
  | sed 's|^commands/||' | sort)

cmd_readme_targets=$(extract_md_link_targets commands/goal/README.md | sort -u)

for c in $disk_goal_cmds; do
  if ! echo "$cmd_readme_targets" | grep -qx "$c"; then
    echo "commands/goal/README.md: missing roster entry for 'commands/goal/$c'"
    failed=1
  fi
done
for c in $disk_top_cmds; do
  # Top-level cross-tool commands referenced as ../<name>.md in the See-also block.
  if ! echo "$cmd_readme_targets" | grep -qx "../$c"; then
    echo "commands/goal/README.md: missing See-also entry for 'commands/$c'"
    failed=1
  fi
done

# --- verdict ------------------------------------------------------------------

if [ $failed -ne 0 ]; then
  echo "check-roster: FAIL"
  exit 1
fi
echo "check-roster: ok"
