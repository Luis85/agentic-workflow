#!/usr/bin/env python3
"""
Markdown guard — advisory frontmatter check after editing artifact .md files.

Event: PostToolUse (matcher: Edit|Write|MultiEdit)
Behavior: advisory — always exits 0, prints a warning when frontmatter is absent.
See docs/hooks.md#pack-3--markdown-guard for contract, enable, and disable instructions.
"""
import sys
import json
import os

ARTIFACT_DIRS = (
    "specs/",
    "docs/adr/",
    "docs/glossary/",
    "discovery/",
    "quality/",
    "sales/",
    "projects/",
    "roadmaps/",
    "scaffolding/",
    "stock-taking/",
    "designs/",
)

# Files that legitimately have no frontmatter even inside artifact dirs
ALLOWED_NO_FRONTMATTER = {
    "README.md",
    "CLAUDE.md",
    "AGENTS.md",
    "GEMINI.md",
}


def has_frontmatter(file_path: str) -> bool | None:
    """Return True if file has YAML frontmatter, False if not, None if unreadable."""
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            if f.readline() != "---\n":
                return False
            for line in f:
                if line == "---\n":
                    return True
        return False
    except Exception:
        return None


def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        sys.exit(0)

    tool_name = data.get("tool_name", "")
    if tool_name not in ("Edit", "Write", "MultiEdit"):
        sys.exit(0)

    file_path = data.get("tool_input", {}).get("file_path", "")
    if not file_path or not file_path.endswith(".md"):
        sys.exit(0)

    basename = os.path.basename(file_path)
    if basename in ALLOWED_NO_FRONTMATTER:
        sys.exit(0)

    normalized = file_path.replace("\\", "/")
    is_artifact = any(d in normalized for d in ARTIFACT_DIRS)
    if not is_artifact:
        sys.exit(0)

    result = has_frontmatter(file_path)
    if result is False:
        print(
            f"[markdown-guard] Advisory: {file_path!r} is missing YAML frontmatter. "
            "Artifact files under specs/, docs/adr/, docs/glossary/ should start with ---. "
            "See docs/hooks.md#false-positive-remediation-2 to suppress. "
            "(Advisory — no action taken.)"
        )

    sys.exit(0)


if __name__ == "__main__":
    main()
