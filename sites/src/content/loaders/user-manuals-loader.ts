/**
 * User manual collection loader.
 *
 * Reads `docs/user-manuals/*.md` so the Astro product page can surface
 * user-facing manuals from the same Markdown files that Obsidian users read.
 */
import type { Loader, LoaderContext } from "astro/loaders";
import { resolve, dirname, basename, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { UserManualSchema } from "../schemas.ts";

const here = dirname(fileURLToPath(import.meta.url));
const defaultManualDir = resolve(here, "../../../../docs/user-manuals");

export interface UserManualLoaderOptions {
  manualDir: string;
}

const DEFAULTS: UserManualLoaderOptions = { manualDir: defaultManualDir };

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
    data[key] = parseScalar((m[2] ?? "").trim());
  }
  return data;
}

function parseScalar(value: string): unknown {
  if (value === "" || value === "~" || value === "null") return null;
  if (value === "true") return true;
  if (value === "false") return false;
  if (/^-?\d+$/.test(value)) return Number(value);
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

export function userManualsLoader(opts?: Partial<UserManualLoaderOptions>): Loader {
  const merged: UserManualLoaderOptions = { ...DEFAULTS, ...(opts ?? {}) };
  return {
    name: "specorator-user-manuals",
    async load(context: LoaderContext): Promise<void> {
      const { store, logger } = context;
      store.clear();

      if (!existsSync(merged.manualDir)) {
        logger.warn(`[astro-product-page] userManuals: directory missing at ${merged.manualDir}`);
        return;
      }

      const files = (await readdir(merged.manualDir))
        .filter((name) => name.endsWith(".md") && name !== "README.md")
        .map((name) => resolve(merged.manualDir, name));

      for (const file of files) {
        const text = await readFile(file, "utf8");
        const fm = parseFrontmatter(text);
        const slug = basename(file, extname(file));
        const candidate = {
          title: fm["title"],
          folder: fm["folder"],
          description: fm["description"],
          manual_type: fm["manual_type"],
          audience: fm["audience"],
          status: fm["status"],
          product: fm["product"],
          content_surface: fm["content_surface"],
          last_reviewed: fm["last_reviewed"],
          slug,
          source_path: `docs/user-manuals/${slug}.md`,
        };

        const parsed = UserManualSchema.safeParse(candidate);
        if (!parsed.success) {
          logger.warn(
            `[astro-product-page] userManuals: skipping ${file}: ${parsed.error.issues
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
