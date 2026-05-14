/**
 * SPEC-SITE-002 — `glossary` collection custom loader.
 *
 * Wraps Astro's standard glob behaviour with the SPEC-SITE-002 fallback
 * logic: when frontmatter omits `definition`, derive it from the first
 * non-frontmatter paragraph trimmed to 280 chars.
 *
 * Also implements the EC-011 duplicate-slug detection at load time:
 * colliding entries are dropped from the collection and logged via the
 * SPEC-SITE-002 stable diagnostic line.
 */
import type { Loader, LoaderContext } from "astro/loaders";
import { resolve, dirname, basename, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { GlossarySchema, detectGlossarySlugCollisions } from "../schemas.ts";
import { parseFrontmatter } from "./parse-frontmatter.js";

const here = dirname(fileURLToPath(import.meta.url));
const defaultGlossaryDir = resolve(here, "../../../../docs/glossary");

export interface GlossaryLoaderOptions {
  glossaryDir: string;
}

const DEFAULTS: GlossaryLoaderOptions = { glossaryDir: defaultGlossaryDir };

/**
 * Strip Markdown headings and prose markers from `body`, then return the
 * first non-empty paragraph trimmed to 280 chars.
 */
function deriveDefinition(body: string): string | null {
  const lines = body.split(/\r?\n/);
  let buffer = "";
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      if (buffer) break;
      continue;
    }
    if (line.startsWith("#") || line.startsWith(">")) {
      if (buffer) break;
      continue;
    }
    buffer += (buffer ? " " : "") + line;
  }
  const trimmed = buffer
    // Strip markdown links / inline code for a cleaner one-liner.
    .replace(/\[([^\]]+)]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
  if (!trimmed) return null;
  return trimmed.length > 280 ? trimmed.slice(0, 280) : trimmed;
}

export function glossaryLoader(opts?: Partial<GlossaryLoaderOptions>): Loader {
  const merged: GlossaryLoaderOptions = { ...DEFAULTS, ...(opts ?? {}) };
  // No `schema` on the Loader: Astro 6 typings require zod-v4 schemas there
  // and we validate with zod 3 inside `load()` ourselves before emitting.
  return {
    name: "specorator-glossary",
    async load(context: LoaderContext): Promise<void> {
      const { store, logger } = context;
      store.clear();

      if (!existsSync(merged.glossaryDir)) {
        logger.warn(
          `[astro-product-page] glossary: directory missing at ${merged.glossaryDir}`,
        );
        return;
      }

      const files = (await readdir(merged.glossaryDir))
        .filter((name) => name.endsWith(".md") && name !== "README.md")
        .map((name) => resolve(merged.glossaryDir, name));

      const candidates: { file: string; slug: string; data: Record<string, unknown> }[] = [];

      for (const file of files) {
        const text = await readFile(file, "utf8");
        const { frontmatter, body } = parseFrontmatter(text) ?? { frontmatter: {}, body: text };
        const slug =
          typeof frontmatter["slug"] === "string"
            ? frontmatter["slug"]
            : basename(file, extname(file));
        const definition =
          typeof frontmatter["definition"] === "string"
            ? frontmatter["definition"]
            : deriveDefinition(body);
        const data = {
          term: frontmatter["term"] ?? slug,
          slug,
          definition,
          aliases: Array.isArray(frontmatter["aliases"]) ? frontmatter["aliases"] : [],
          related: Array.isArray(frontmatter["related"]) ? frontmatter["related"] : [],
        };
        candidates.push({ file, slug, data });
      }

      // EC-011 — duplicate-slug detection runs before validation.
      const collisions = detectGlossarySlugCollisions(
        candidates.map((c) => ({ file: c.file, entry: { slug: c.slug } })),
      );
      const collidingFiles = new Set<string>();
      for (const [slug, files] of collisions) {
        const sorted = [...files].sort();
        const fileA = sorted[0] ?? "";
        const fileB = sorted[1] ?? "";
        logger.warn(
          `[astro-product-page] glossary: duplicate slug "${slug}" in ${fileA} and ${fileB}`,
        );
        for (const f of files) collidingFiles.add(f);
      }

      for (const candidate of candidates) {
        if (collidingFiles.has(candidate.file)) continue;

        const parsed = GlossarySchema.safeParse(candidate.data);
        if (!parsed.success) {
          logger.warn(
            `[astro-product-page] glossary: skipping ${candidate.file}: ${parsed.error.issues
              .map((i) => i.path.join(".") + ":" + i.message)
              .join("; ")}`,
          );
          continue;
        }
        store.set({ id: candidate.slug, data: parsed.data });
      }
    },
  };
}
