/**
 * SPEC-SITE-003 — `workflowStates` collection custom loader.
 *
 * Globs `specs/<feature>/workflow-state.md` and validates each frontmatter
 * with `WorkflowStateSchema`. Per SPEC-SITE-003 §Errors, entries whose
 * `current_stage` is outside `StageEnum` (or any other schema mismatch) are
 * soft-skipped with a stable stderr log; other entries continue to load.
 * The collection only hard-fails when it ends up empty (REQ-SITE-007 — the
 * page consumer enforces the empty-collection guard).
 *
 * Frontmatter parsing tolerates inline comments (`key: value   # explanation`)
 * because some legacy `workflow-state.md` files annotate the enum values.
 */
import type { Loader, LoaderContext } from "astro/loaders";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { readdir, readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { WorkflowStateSchema } from "../schemas.ts";
import { parseFrontmatter } from "./parse-frontmatter.js";

const here = dirname(fileURLToPath(import.meta.url));
const defaultSpecsDir = resolve(here, "../../../../specs");

export interface WorkflowStatesLoaderOptions {
  specsDir: string;
}

const DEFAULTS: WorkflowStatesLoaderOptions = { specsDir: defaultSpecsDir };

export function workflowStatesLoader(opts?: Partial<WorkflowStatesLoaderOptions>): Loader {
  const merged: WorkflowStatesLoaderOptions = { ...DEFAULTS, ...(opts ?? {}) };
  // No `schema` on the Loader: Astro 6 typings require zod-v4 schemas there
  // and we validate with zod 3 inside `load()` ourselves before emitting.
  return {
    name: "specorator-workflow-states",
    async load(context: LoaderContext): Promise<void> {
      const { store, logger } = context;
      store.clear();

      if (!existsSync(merged.specsDir)) {
        logger.warn(
          `[astro-product-page] workflowStates: specs/ directory missing at ${merged.specsDir}`,
        );
        return;
      }

      const featureDirs = (await readdir(merged.specsDir, { withFileTypes: true }))
        .filter((d) => d.isDirectory())
        .map((d) => resolve(merged.specsDir, d.name));

      for (const dir of featureDirs) {
        const file = resolve(dir, "workflow-state.md");
        try {
          await stat(file);
        } catch {
          continue;
        }
        const text = await readFile(file, "utf8");
        const fm = (parseFrontmatter(text, { stripInlineComments: true }) ?? { frontmatter: {}, body: text }).frontmatter;
        const parsed = WorkflowStateSchema.safeParse(fm);
        if (!parsed.success) {
          logger.warn(
            `[astro-product-page] workflowStates: skipping ${file}: ${parsed.error.issues
              .map((i) => i.path.join(".") + ":" + i.message)
              .join("; ")}`,
          );
          continue;
        }
        store.set({ id: parsed.data.feature, data: parsed.data });
      }
    },
  };
}
