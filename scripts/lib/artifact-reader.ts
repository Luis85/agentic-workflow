import { existsSync } from "node:fs";
import { ZodError, type ZodType } from "zod";
import { readText } from "./fs-md.js";
import { extractFrontmatter, parseSimpleYaml } from "./repo.js";

/**
 * Migration status (ADR-0042 compliance tracking):
 *
 * Migrated consumers (this PR):
 *   - scripts/lib/spec-state.ts
 *   - scripts/lib/agent-artifacts.ts
 *   - scripts/lib/adr.ts
 *   - scripts/lib/quality-metrics.ts
 *   - scripts/lib/obsidian.ts
 *   - scripts/lib/roadmaps.ts
 *   - scripts/lib/traceability.ts
 *   - scripts/lib/release-stubify.ts
 *   - scripts/lib/release-package-contract.ts
 *   - scripts/check-token-budget.ts
 *   - scripts/check-frontmatter.ts
 *   - scripts/check-backlog.ts
 *   - scripts/sync-backlog.ts
 *
 * Remaining @internal callers (legitimate exceptions — not file-based reads):
 *   - scripts/check-claude-plugin.ts (raw text snippet parsing)
 */

export interface ParsedArtifact<T> {
  data: T;
  frontmatterRaw: string;
  body: string;
  path: string;
}

/**
 * Read a Markdown file and validate its frontmatter against schema.
 * - File missing → throws ENOENT.
 * - No frontmatter block → schema.parse({}) is called, which throws ZodError for required fields.
 * - Frontmatter present but fails schema → throws ZodError.
 *
 * @see ADR-0042
 */
export function readArtifact<T>(filePath: string, schema: ZodType<T>): ParsedArtifact<T> {
  const text = readText(filePath);
  const block = extractFrontmatter(text);
  const raw = block?.raw ?? "";
  const body = block?.body ?? text;
  const fm = raw ? parseSimpleYaml(raw) : {};
  const data = schema.parse(fm);
  return { data, frontmatterRaw: raw, body, path: filePath };
}

/**
 * Like readArtifact but returns null if the file does not exist.
 * Still throws ZodError if file exists but frontmatter is invalid.
 */
export function readArtifactOrNull<T>(filePath: string, schema: ZodType<T>): ParsedArtifact<T> | null {
  if (!existsSync(filePath)) return null;
  return readArtifact(filePath, schema);
}

/**
 * Like readArtifactOrNull but also returns null when frontmatter fails schema validation.
 * Use in diagnostic collectors (functions returning string[]/Diagnostic[] rather than throwing).
 * For callers that require valid frontmatter, use readArtifact or readArtifactOrNull.
 */
export function readArtifactSafe<T>(filePath: string, schema: ZodType<T>): ParsedArtifact<T> | null {
  if (!existsSync(filePath)) return null;
  try {
    return readArtifactOrNull(filePath, schema);
  } catch (err) {
    // Only swallow schema-validation failures; re-throw filesystem/runtime errors
    // (EACCES, EISDIR, etc.) so callers see real breakages instead of null.
    if (err instanceof ZodError) return null;
    throw err;
  }
}
