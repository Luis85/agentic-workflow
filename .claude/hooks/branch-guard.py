#!/usr/bin/env python3
"""
Branch guard — blocks git commit on main or develop.

Event: PreToolUse (matcher: Bash)
Behavior: blocking — exits 2 when git commit is attempted on a protected branch.
See docs/hooks.md#pack-2--branch-guard for contract, enable, and disable instructions.

Note: A simpler inline version of this guard is already wired into .claude/settings.json.
This script version is provided for easier testing and customisation.
"""
import sys
import json
import re
import subprocess

PROTECTED_BRANCHES = {"main", "develop"}


def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        sys.exit(0)

    tool_name = data.get("tool_name", "")
    if tool_name != "Bash":
        sys.exit(0)

    command = data.get("tool_input", {}).get("command", "")

    # Strip quoted strings to avoid false positives (e.g. commit message content)
    dq, sq = '"', "'"
    cleaned = re.sub(dq + r'[^"]*' + dq + "|" + sq + r"[^']*" + sq, "", command)

    if not re.search(r"\bgit\b[^|]*\scommit\b", cleaned):
        sys.exit(0)

    try:
        result = subprocess.run(
            ["git", "symbolic-ref", "--short", "HEAD"],
            capture_output=True,
            text=True,
            timeout=5,
        )
        branch = result.stdout.strip()
    except Exception:
        sys.exit(0)

    if branch in PROTECTED_BRANCHES:
        print(
            f"[branch-guard] Commit on {branch!r} blocked. "
            "Use a topic branch. See docs/branching.md.",
            file=sys.stderr,
        )
        sys.exit(2)

    sys.exit(0)


if __name__ == "__main__":
    main()
