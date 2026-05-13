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
    (r"rm\s+-rf\s+/(?!tmp(?:/|$|\s))", "destructive rm outside /tmp"),
    (r"chmod\s+777", "overly permissive chmod 777"),
    (r"npm\s+publish(?!\s+--dry-run)", "npm publish without --dry-run"),
]

# Labels from RISKY_PATTERNS to suppress per-detection.
# Add a label string here to silence a specific false positive without affecting other checks.
# Example: SUPPRESSED_LABELS = {"npm token reference"}
SUPPRESSED_LABELS: set[str] = set()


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

    findings = []
    for pattern, label in RISKY_PATTERNS:
        if label in SUPPRESSED_LABELS:
            continue
        if re.search(pattern, command, re.IGNORECASE):
            findings.append(label)

    if findings:
        labels = ", ".join(findings)
        print(
            f"[secret-guard] Advisory: command matches risky pattern(s): {labels}. "
            "Review before proceeding. Add the label to SUPPRESSED_LABELS in the script or "
            "see docs/hooks.md#false-positive-remediation-3 to suppress. "
            "(Advisory — command will proceed.)"
        )

    sys.exit(0)


if __name__ == "__main__":
    main()
