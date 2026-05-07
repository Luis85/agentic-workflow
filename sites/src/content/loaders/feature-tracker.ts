/**
 * SPEC-SITE-004 — `features` collection custom loader (hybrid resolver).
 *
 * Stub created at T-SITE-009 so `sites/src/content/config.ts` can register
 * the collection without forward-declaring it. Full implementation lands in
 * T-SITE-013 once T-SITE-012's resolver-merge tests are green.
 *
 * The stub reads `issues/*.md` and emits each parsed entry into the loader
 * store keyed by `feature_slug`. Snapshot enrichment, workflow-state cross-
 * reference, and `lastSnapshotAt` virtual export are added in T-SITE-013.
 */
import type { Loader, LoaderContext } from "astro/loaders";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { IssueFrontmatterSchema } from "../schemas.ts";

const here = dirname(fileURLToPath(import.meta.url));
const defaultIssuesDir = resolve(here, "../../../../issues");

export interface FeatureTrackerOptions {
  issuesDir: string;
  snapshotPath: string;
}

const DEFAULTS: FeatureTrackerOptions = {
  issuesDir: defaultIssuesDir,
  snapshotPath: resolve(here, "../../../src/data/issues.json"),
};

function parseFrontmatter(text: string): Record<string, unknown> | null {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const raw = match[1] ?? "";
  // Tiny YAML subset — sufficient for `issues/*.md` frontmatter.
  const data: Record<string, unknown> = {};
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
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

export function featureTrackerLoader(opts?: Partial<FeatureTrackerOptions>): Loader {
  const merged: FeatureTrackerOptions = { ...DEFAULTS, ...(opts ?? {}) };
  return {
    name: "specorator-feature-tracker",
    async load(context: LoaderContext): Promise<void> {
      const { store, logger } = context;
      store.clear();

      if (!existsSync(merged.issuesDir)) {
        logger.warn(
          `[astro-product-page] features: issues directory missing at ${merged.issuesDir}; collection will be empty`,
        );
        return;
      }

      const files = (await readdir(merged.issuesDir))
        .filter((name) => name.endsWith(".md") && name !== "README.md")
        .map((name) => resolve(merged.issuesDir, name));

      for (const file of files) {
        const text = await readFile(file, "utf8");
        const fm = parseFrontmatter(text);
        if (!fm) {
          logger.warn(
            `[astro-product-page] features: skipping ${file}: no frontmatter`,
          );
          continue;
        }
        const parsed = IssueFrontmatterSchema.safeParse(fm);
        if (!parsed.success) {
          logger.warn(
            `[astro-product-page] features: skipping ${file}: ${parsed.error.issues
              .map((i) => i.path.join(".") + ":" + i.message)
              .join("; ")}`,
          );
          continue;
        }
        const data = parsed.data;
        store.set({
          id: data.feature_slug,
          data: {
            issue_number: data.issue_number,
            title: data.title,
            feature_slug: data.feature_slug,
            type: data.type,
            roadmap_status: data.roadmap_status,
            stage: data.stage ?? null,
            github_url: data.github_url,
            labels: data.labels,
            body_excerpt: null,
            last_seen_at: null,
            source: "local",
          },
        });
      }
    },
  };
}
