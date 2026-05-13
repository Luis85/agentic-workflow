#!/usr/bin/env python3
"""
Worktree guard — advisory warning when Claude edits a non-trivial file
outside a .worktrees/<slug>/ working directory.

Event: PreToolUse (matcher: Edit|Write|MultiEdit)
Behavior: advisory — always exits 0, prints a warning when triggered.
See docs/hooks.md#pack-1--worktree-guard for contract, enable, and disable instructions.
"""
import sys
import json
import os

NON_TRIVIAL_DIRS = (
    "src/",
    "docs/",
    "specs/",
    ".claude/",
    "agents/",
    "scripts/",
    "templates/",
    "plugins/",
    "sites/",
)

ALLOWED_BASENAMES = {
    "README.md",
    "CLAUDE.md",
    "AGENTS.md",
    "GEMINI.md",
    ".gitignore",
    "package.json",
    "tsconfig.json",
}


def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        sys.exit(0)

    tool_name = data.get("tool_name", "")
    if tool_name not in ("Edit", "Write", "MultiEdit"):
        sys.exit(0)

    file_path = data.get("tool_input", {}).get("file_path", "")
    if not file_path:
        sys.exit(0)

    normalized = file_path.replace("\\", "/")

    # Already inside a worktree — no warning needed
    if ".worktrees/" in normalized:
        sys.exit(0)

    # Allowed top-level files
    if os.path.basename(normalized) in ALLOWED_BASENAMES:
        sys.exit(0)

    # Check whether the path touches a non-trivial directory
    is_non_trivial = any(
        ("/" + d) in normalized or normalized.startswith(d)
        for d in NON_TRIVIAL_DIRS
    )

    if is_non_trivial:
        print(
            f"[worktree-guard] Advisory: editing {file_path!r} outside a worktree. "
            "For non-trivial work, consider using a topic branch in .worktrees/<slug>/. "
            "See docs/worktrees.md. (Advisory — edit will proceed.)"
        )

    sys.exit(0)


if __name__ == "__main__":
    main()
