/**
 * SPEC-SITE-001 — `adrs` collection custom loader.
 *
 * Wraps Astro's standard glob behaviour with the SPEC-SITE-001 derivation
 * rules: when frontmatter omits `id`, derive it from the filename prefix
 * (`NNNN-slug.md` -> `ADR-NNNN`). `number` is the numeric component of `id`;
 * `slug` is the filename stem minus the prefix. Each entry is validated by
 * `AdrSchema`; soft-fails are skipped with a stable stderr log per
 * SPEC-SITE-001 §Errors.
 */
import type { Loader, LoaderContext } from "astro/loaders";
import { resolve, dirname, basename, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { AdrSchema } from "../schemas.ts";

const here = dirname(fileURLToPath(import.meta.url));
const defaultAdrDir = resolve(here, "../../../../docs/adr");

export interface AdrLoaderOptions {
  adrDir: string;
}

const DEFAULTS: AdrLoaderOptions = { adrDir: defaultAdrDir };

const FILENAME_RE = /^(\d{4})-([a-z0-9][a-z0-9-]*)$/;

function parseFrontmatter(text: string): Record<string, unknown> {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const raw = match[1] ?? "";
  const data: Record<string, unknown> = {};
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_-]*):\s*(.*)$/);
    if (!m) continue;
    const key = m[1] as string;
    const value = (m[2] ?? "").trim();
    data[key] = parseScalar(value);
  }
  return data;
}

function parseScalar(value: string): unknown {
  if (value === "" || value === "~" || value === "null") return null;
  if (value === "true") return true;
  if (value === "false") return false;
  if (/^-?\d+$/.test(value)) return Number(value);
  if (value.startsWith("[") && value.endsWith("]")) {
    const inner = value.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(",").map((s) => parseScalar(s.trim()));
  }
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

export function adrLoader(opts?: Partial<AdrLoaderOptions>): Loader {
  const merged: AdrLoaderOptions = { ...DEFAULTS, ...(opts ?? {}) };
  // No `schema` on the Loader: Astro 6 typings require zod-v4 schemas there
  // and we validate with zod 3 inside `load()` ourselves before emitting.
  return {
    name: "specorator-adr",
    async load(context: LoaderContext): Promise<void> {
      const { store, logger } = context;
      store.clear();

      if (!existsSync(merged.adrDir)) {
        logger.warn(`[astro-product-page] adrs: directory missing at ${merged.adrDir}`);
        return;
      }

      const files = (await readdir(merged.adrDir))
        .filter((name) => name.endsWith(".md") && name !== "README.md")
        .map((name) => resolve(merged.adrDir, name));

      for (const file of files) {
        const stem = basename(file, extname(file));
        const filenameMatch = stem.match(FILENAME_RE);
        if (!filenameMatch) {
          logger.warn(
            `[astro-product-page] adrs: skipping ${file}: filename does not match NNNN-slug pattern`,
          );
          continue;
        }
        const filenameNumber = Number(filenameMatch[1]);
        const filenameSlug = filenameMatch[2] ?? "";

        const text = await readFile(file, "utf8");
        const fm = parseFrontmatter(text);

        const id = typeof fm["id"] === "string" ? fm["id"] : `ADR-${String(filenameNumber).padStart(4, "0")}`;
        // ADR frontmatter uses the hyphenated `superseded-by` key (see
        // `templates/adr-template.md` and every ADR under `docs/adr/`).
        // Map it to the schema's `superseded_by` field. Empty default
        // (`[]`) and YAML null (`~`) collapse to undefined; the schema
        // only accepts a single `ADR-NNNN` string.
        const supersededByRaw = fm["superseded-by"];
        const candidate = {
          id,
          number: filenameNumber,
          title: fm["title"],
          status: fm["status"],
          date: fm["date"],
          slug: typeof fm["slug"] === "string" ? fm["slug"] : filenameSlug,
          supersedes: Array.isArray(fm["supersedes"]) ? fm["supersedes"] : [],
          superseded_by: typeof supersededByRaw === "string" ? supersededByRaw : undefined,
        };

        const parsed = AdrSchema.safeParse(candidate);
        if (!parsed.success) {
          logger.warn(
            `[astro-product-page] adrs: skipping ${file}: ${parsed.error.issues
              .map((i) => i.path.join(".") + ":" + i.message)
              .join("; ")}`,
          );
          continue;
        }
        store.set({ id: parsed.data.slug, data: parsed.data });
      }
    },
  };
}
