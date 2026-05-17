#!/usr/bin/env bash
# scripts/check-all.sh — orchestrator for the plugin's local verify gate.
# See docs/automation-spec.md for the full check categories.

set -e
cd "$(dirname "$0")/.."

echo "== check-all.sh =="
bash scripts/check-frontmatter.sh
bash scripts/check-vocabulary.sh
bash scripts/check-iso8601.sh
bash scripts/check-tool-lists.sh
bash scripts/check-roster.sh
bash scripts/check-obsidian.sh
bash scripts/check-self-application.sh
bash scripts/check-goal-length.sh
echo "== all checks passed =="
