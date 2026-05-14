import { existsSync } from "node:fs";
import { type ZodSchema } from "zod";
import { readText } from "./fs-md.js";
import { extractFrontmatter, parseSimpleYaml } from "./repo.js";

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
export function readArtifact<T>(filePath: string, schema: ZodSchema<T>): ParsedArtifact<T> {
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
export function readArtifactOrNull<T>(filePath: string, schema: ZodSchema<T>): ParsedArtifact<T> | null {
  if (!existsSync(filePath)) return null;
  return readArtifact(filePath, schema);
}
