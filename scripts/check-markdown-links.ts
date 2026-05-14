import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Diagnostic } from "./lib/diagnostics.js";
import { failIfErrors, markdownFiles, readText, relativeToRoot } from "./lib/repo.js";
import {
  collectAnchors,
  linkDiagnostic,
  safeDecode,
  shouldIgnoreTarget,
  stripCodeRegions,
} from "./lib/markdown-links.js";
import { registerCheck } from "./lib/tasks.js";

function isMain(): boolean {
  return process.argv[1] === fileURLToPath(import.meta.url);
}

const linkPattern = /!?\[[^\]]*?\]\(([^)\s]+(?:\s+"[^"]*")?)\)/g;

function runMarkdownLinksCheck(): Diagnostic[] {
  const errors: Diagnostic[] = [];

  for (const filePath of markdownFiles()) {
    const text = readText(filePath);
    const lines = stripCodeRegions(text).split(/\r?\n/);
    for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
      const line = lines[lineIndex];
      for (const match of line.matchAll(linkPattern)) {
        const rawTarget = match[1].replace(/\s+"[^"]*"$/, "").trim();
        const target = rawTarget.replace(/^<|>$/g, "");
        if (shouldIgnoreTarget(target)) continue;

        const [targetPath, rawAnchor] = target.split("#");
        const decodedPath = safeDecode(targetPath);
        const decodedAnchor = safeDecode(rawAnchor);

        if (!decodedPath.ok || !decodedAnchor.ok) {
          errors.push(linkDiagnostic("LINK_URI", relativeToRoot(filePath), lineIndex + 1, target));
          continue;
        }

        const resolvedPath = targetPath
          ? path.resolve(path.dirname(filePath), decodedPath.value)
          : filePath;

        if (targetPath && !fs.existsSync(resolvedPath)) {
          errors.push(linkDiagnostic("LINK_FILE", relativeToRoot(filePath), lineIndex + 1, target));
          continue;
        }

        if (rawAnchor && fs.existsSync(resolvedPath)) {
          const anchors = collectAnchors(readText(resolvedPath));
          const anchor = decodedAnchor.value.toLowerCase();
          if (!anchors.has(anchor)) {
            errors.push(linkDiagnostic("LINK_ANCHOR", relativeToRoot(filePath), lineIndex + 1, target));
          }
        }
      }
    }
  }

  return errors;
}

registerCheck({
  id: "markdown-links",
  match: (file) => file.endsWith(".md") || file.endsWith(".mdx"),
  async run(_ctx) {
    return runMarkdownLinksCheck();
  },
});

// CLI execution — runs when invoked directly (e.g. `tsx scripts/check-markdown-links.ts`).
if (isMain()) {
  failIfErrors(runMarkdownLinksCheck(), "check:links");
}
