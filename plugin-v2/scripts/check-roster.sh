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

# --- 6. AGENTS.md skill + agent roster coverage -------------------------------
#
# AGENTS.md ships two roster tables — `## Subagent roster` (with a "Consult-only"
# sub-table) and `## Skill roster`. Every agent in the manifest MUST appear in
# the Subagent roster section; every skill in the manifest MUST appear in the
# Skill roster section. Drift = FAIL.

check_6() {
  local agents_md="AGENTS.md"
  if [ ! -f "$agents_md" ]; then
    echo "AGENTS.md: missing — cannot verify roster coverage"
    failed=1
    return
  fi

  # Slice out the Subagent roster section (from its heading to the next "## "
  # heading at the same level). awk handles the boundary; grep extracts the
  # backticked names from inline-code table cells.
  local subagent_block skill_block
  subagent_block=$(awk '
    /^## Subagent roster/ { in_sect=1; next }
    in_sect && /^## / { in_sect=0 }
    in_sect { print }
  ' "$agents_md")
  skill_block=$(awk '
    /^## Skill roster/ { in_sect=1; next }
    in_sect && /^## / { in_sect=0 }
    in_sect { print }
  ' "$agents_md")

  # Extract the agent / skill names from inline-link cells like
  # `[`observer`](agents/observer.md)`.
  local agents_in_md skills_in_md
  agents_in_md=$(echo "$subagent_block" \
    | grep -oE '\[`[a-z][a-z0-9-]+`\]\(agents/[a-z0-9-]+\.md\)' \
    | sed -E 's|.*\(agents/([a-z0-9-]+)\.md\)|\1.md|' | sort -u)
  skills_in_md=$(echo "$skill_block" \
    | grep -oE '\[`[a-z][a-z0-9-]+`\]\(skills/[a-z0-9-]+/SKILL\.md\)' \
    | sed -E 's|.*\(skills/([a-z0-9-]+)/SKILL\.md\)|\1|' | sort -u)

  for a in $disk_agents; do
    if ! echo "$agents_in_md" | grep -qx "$a"; then
      echo "AGENTS.md: missing Subagent roster entry for 'agents/$a'"
      failed=1
    fi
  done
  for s in $disk_skills; do
    if ! echo "$skills_in_md" | grep -qx "$s"; then
      echo "AGENTS.md: missing Skill roster entry for 'skills/$s/SKILL.md'"
      failed=1
    fi
  done
}

check_6

# --- 7. Root README inventory count coverage ----------------------------------
#
# README.md's `## Status` line declares the inventory counts the plugin claims
# to ship — `N subagents`, `N skills`, `N slash commands`, `N templates`. Each
# count MUST match disk reality. Drift = FAIL.

check_7() {
  local readme="README.md"
  if [ ! -f "$readme" ]; then
    echo "README.md: missing — cannot verify inventory counts"
    failed=1
    return
  fi

  # Disk counts.
  local n_agents n_skills n_cmds n_templates
  n_agents=$(echo "$disk_agents" | grep -c .)
  n_skills=$(echo "$disk_skills" | grep -c .)
  n_cmds=$(( $(echo "$disk_goal_cmds" | grep -c .) + $(echo "$disk_top_cmds" | grep -c .) ))
  n_templates=$(find templates -maxdepth 1 -name '*-template.md' -type f 2>/dev/null | wc -l | tr -d ' ')

  # Extract each claimed count via regex. Each row matches the first integer
  # before the keyword on the README's `## Status` line.
  local claimed_agents claimed_skills claimed_cmds claimed_templates
  claimed_agents=$(grep -oE '[0-9]+ subagents?' "$readme" | head -1 | awk '{print $1}')
  claimed_skills=$(grep -oE '[0-9]+ skills?' "$readme" | head -1 | awk '{print $1}')
  claimed_cmds=$(grep -oE '[0-9]+ slash commands?' "$readme" | head -1 | awk '{print $1}')
  claimed_templates=$(grep -oE '[0-9]+ templates?' "$readme" | head -1 | awk '{print $1}')

  for pair in \
    "subagents:${claimed_agents}:${n_agents}" \
    "skills:${claimed_skills}:${n_skills}" \
    "slash-commands:${claimed_cmds}:${n_cmds}" \
    "templates:${claimed_templates}:${n_templates}"; do
    local label claim actual
    label=${pair%%:*}
    claim=$(echo "$pair" | cut -d: -f2)
    actual=$(echo "$pair" | cut -d: -f3)
    if [ -z "$claim" ]; then
      echo "README.md: no $label count found on the '## Status' line"
      failed=1
    elif [ "$claim" != "$actual" ]; then
      echo "README.md: $label count drift — claims $claim, disk has $actual"
      failed=1
    fi
  done
}

check_7

# --- verdict ------------------------------------------------------------------

if [ $failed -ne 0 ]; then
  echo "check-roster: FAIL"
  exit 1
fi
echo "check-roster: ok"
