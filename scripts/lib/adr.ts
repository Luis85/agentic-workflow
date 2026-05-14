import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { readArtifactOrNull } from "./artifact-reader.js";
import { readText, repoRoot } from "./repo.js";

const AdrFrontmatterSchema = z.object({
  title: z.string().optional(),
  status: z.string().optional(),
});

export type AdrRecord = {
  number: string;
  fileName: string;
  title: unknown;
  status: unknown;
};

/**
 * ADR metadata used by generated index checks.
 *
 * @typedef {object} AdrRecord
 * @property {string} number - Four-digit ADR number from the filename.
 * @property {string} fileName - Markdown filename below `docs/adr`.
 * @property {unknown} title - Title from frontmatter, heading text, or filename fallback.
 * @property {unknown} status - Normalized status from frontmatter, body text, or fallback.
 */

/**
 * Read ADR metadata from `docs/adr`.
 *
 * @returns {AdrRecord[]} ADR records sorted by filename.
 */
export function getAdrs(): AdrRecord[] {
  const dir = path.join(repoRoot, "docs/adr");
  return fs
    .readdirSync(dir)
    .filter((name) => /^0\d{3}-.+\.md$/.test(name))
    .sort()
    .map((fileName) => {
      const filePath = path.join(dir, fileName);
      const text = readText(filePath);
      const parsed = readArtifactOrNull(filePath, AdrFrontmatterSchema);
      const number = fileName.slice(0, 4);
      const title = parsed?.data.title || titleFromHeading(text) || fileName;
      const status = normalizeStatus(parsed?.data.status || statusFromBody(text) || "unknown");
      return { number, fileName, title, status };
    });
}

/**
 * Render the generated ADR index table used by `docs/adr/README.md`.
 *
 * @returns {string} Markdown table containing ADR number, title, and status.
 */
export function renderAdrIndex(): string {
  const rows = [
    "| # | Title | Status |",
    "|---|---|---|",
    ...getAdrs().map(
      (adr) => `| [${adr.number}](${adr.fileName}) | ${adr.title} | ${adr.status} |`,
    ),
  ];
  return rows.join("\n");
}

function titleFromHeading(text: string): string | null {
  const match = text.match(/^#\s+ADR-\d{4}\s+—\s+(.+)$/m);
  return match ? match[1].trim() : null;
}

function statusFromBody(text: string): string | null {
  const match = text.match(/^## Status\s+([\s\S]*?)(?:\n## |\n---|$)/m);
  if (!match) return null;
  const firstLine = match[1].trim().split(/\r?\n/)[0];
  return firstLine || null;
}

/**
 * Convert an ADR status string to title case for stable generated output.
 *
 * @param {unknown} value - Raw status value from frontmatter or body text.
 * @returns {unknown} Title-cased status string, or the original falsy value.
 */
export function normalizeStatus(value: unknown): unknown {
  if (!value) return value;
  return String(value)
    .split(/\s+/)
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1).toLowerCase() : part))
    .join(" ");
}
