#!/usr/bin/env python3
"""
Secret / risky guard — advisory warning when a Bash command contains secret-like
or dangerous patterns.

Event: PreToolUse (matcher: Bash)
Behavior: advisory — always exits 0, prints a warning listing matched patterns.
See docs/hooks.md#pack-4--secret--risky-guard for contract, enable, and disable instructions.
"""
import sys
import json
import re

# (pattern, human-readable label)
RISKY_PATTERNS = [
    (r"password\s*=\s*\S+", "hardcoded password"),
    (r"secret\s*=\s*\S+", "hardcoded secret"),
    (r"api_key\s*=\s*\S+", "hardcoded API key"),
    (r"token\s*=\s*['\"]?[A-Za-z0-9\-_]{20,}", "hardcoded token"),
    (r"\bAWS_SECRET\b", "AWS secret reference"),
    (r"\bGHE?_TOKEN\b", "GitHub token reference"),
    (r"\bNPM_TOKEN\b", "npm token reference"),
    (r"rm\s+-rf\s+/(?!tmp)", "destructive rm outside /tmp"),
    (r"chmod\s+777", "overly permissive chmod 777"),
    (r"npm\s+publish(?!\s+--dry-run)", "npm publish without --dry-run"),
]

# Literal substrings that, when present in the command, suppress ALL pattern checks.
# Add project-specific safe phrases here to reduce false positives.
ALLOWED_PATTERNS: list[str] = []


def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        sys.exit(0)

    tool_name = data.get("tool_name", "")
    if tool_name != "Bash":
        sys.exit(0)

    command = data.get("tool_input", {}).get("command", "")
    if not command:
        sys.exit(0)

    # Check allowlist — if any allowed pattern appears, skip all checks
    for allowed in ALLOWED_PATTERNS:
        if allowed in command:
            sys.exit(0)

    findings = []
    for pattern, label in RISKY_PATTERNS:
        if re.search(pattern, command, re.IGNORECASE):
            findings.append(label)

    if findings:
        labels = ", ".join(findings)
        print(
            f"[secret-guard] Advisory: command matches risky pattern(s): {labels}. "
            "Review before proceeding. Add to ALLOWED_PATTERNS in the script or "
            "see docs/hooks.md#false-positive-remediation-3 to suppress. "
            "(Advisory — command will proceed.)"
        )

    sys.exit(0)


if __name__ == "__main__":
    main()
