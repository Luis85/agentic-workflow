/**
 * SPEC-SITE-004 — `features` collection custom loader (hybrid resolver).
 *
 * Two surfaces:
 *   1. `featureTrackerLoader(opts)` — returns the Astro `Loader` registered
 *      by `sites/src/content.config.ts`. Reads `specs/<feature>/workflow-state.md`
 *      directly so the cross-ref fallback (Step 4 of SPEC-SITE-004 §Behaviour)
 *      cannot depend on producer/consumer ordering across sibling collections.
 *      Astro 6's `Loader` API does not expose sibling content collections to a
 *      consumer, and the `meta` KV is per-loader, so the previous "read meta
 *      written by `workflow-states-loader`" path was unreachable in practice.
 *   2. `resolveTrackerData(input)` — pure async function consumed by both
 *      the loader and unit tests. Handles the seven-step sequence in
 *      SPEC-SITE-004 §Behaviour without any Astro/loader-context coupling.
 *
 * Failure modes:
 *   - Malformed `issues/*.md` frontmatter -> stderr log + entry skipped.
 *   - Snapshot absent -> `snapshotState='absent'`, all entries `source='local'`.
 *   - Snapshot invalid -> `snapshotState='invalid'`, all entries `source='local'`.
 *   - Empty entry list -> the `features` collection ends up empty; the page
 *     consumer (`index.astro`) raises EMPTY_COLLECTION_FEATURES per REQ-SITE-007.
 *   - Snapshot-only entries (no matching `issues/*.md`) -> excluded.
 */
import type { Loader, LoaderContext } from "astro/loaders";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readdir, readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import type { ZodIssue } from "zod";
import {
  IssueFrontmatterSchema,
  StageEnum,
  WorkflowStateSchema,
  type ResolvedTrackerEntry,
  type SnapshotIssue,
  type WorkflowState,
} from "../schemas.ts";
import { resolveSnapshot, type SnapshotState } from "./snapshot-resolver.ts";

const here = dirname(fileURLToPath(import.meta.url));
const defaultIssuesDir = resolve(here, "../../../../issues");
const defaultSnapshotPath = resolve(here, "../../../src/data/issues.json");
const defaultSpecsDir = resolve(here, "../../../../specs");

export interface FeatureTrackerOptions {
  issuesDir: string;
  snapshotPath: string;
  specsDir: string;
}

const DEFAULTS: FeatureTrackerOptions = {
  issuesDir: defaultIssuesDir,
  snapshotPath: defaultSnapshotPath,
  specsDir: defaultSpecsDir,
};

/** Result of `resolveTrackerData()` — the public seam consumed by tests. */
export interface ResolveTrackerDataResult {
  entries: ResolvedTrackerEntry[];
  lastSnapshotAt: string | null;
  snapshotState: "present-fresh" | "present-stale" | "absent" | "invalid";
}

export interface ResolveTrackerDataInput {
  issuesDir: string;
  snapshotPath: string;
  workflowStates: ReadonlyArray<WorkflowState>;
  /** Injectable clock; defaults to wall-clock. */
  now?: () => Date;
  /** Sink for diagnostics. Defaults to writing to stderr. */
  log?: (message: string) => void;
}

const ROADMAP_PRIORITY: Record<string, number> = {
  "in-progress": 0,
  "in-review": 1,
  planned: 2,
  proposed: 3,
  shipped: 4,
  cancelled: 5,
  parked: 6,
};

function defaultLog(message: string): void {
  process.stderr.write(message + "\n");
}

function stripInlineComment(value: string): string {
  let quote: string | null = null;
  for (let i = 0; i < value.length; i += 1) {
    const ch = value[i];
    const prev = value[i - 1];
    if ((ch === '"' || ch === "'") && prev !== "\\") {
      quote = quote === ch ? null : quote ?? ch;
      continue;
    }
    if (ch === "#" && !quote && (i === 0 || /\s/.test(prev ?? ""))) {
      return value.slice(0, i).trimEnd();
    }
  }
  return value;
}

function parseFrontmatter(text: string, options: { stripInlineComments?: boolean } = {}): Record<string, unknown> | null {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const raw = match[1] ?? "";
  const data: Record<string, unknown> = {};
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_-]*):\s*(.*)$/);
    if (!m) continue;
    const key = m[1] as string;
    let value = (m[2] ?? "").trim();
    if (options.stripInlineComments) value = stripInlineComment(value).trim();
    data[key] = parseScalar(value);
  }
  return data;
}

/**
 * Load `specs/<feature>/workflow-state.md` files from disk and validate each
 * against `WorkflowStateSchema`. Soft-skip semantics (per SPEC-SITE-003): a
 * malformed frontmatter or an out-of-enum `current_stage` is logged and that
 * single entry is dropped; the rest still load.
 *
 * Exposed so unit tests can lock the cross-ref enrichment contract without
 * Astro's loader pipeline. Used internally by `featureTrackerLoader.load()`.
 */
export async function loadWorkflowStates(
  specsDir: string,
  log: (message: string) => void = defaultLog,
): Promise<WorkflowState[]> {
  if (!existsSync(specsDir)) return [];
  const dirents = await readdir(specsDir, { withFileTypes: true });
  const states: WorkflowState[] = [];
  for (const dirent of dirents) {
    if (!dirent.isDirectory()) continue;
    const file = resolve(specsDir, dirent.name, "workflow-state.md");
    try {
      await stat(file);
    } catch {
      continue;
    }
    const text = await readFile(file, "utf8");
    const fm = parseFrontmatter(text, { stripInlineComments: true });
    if (!fm) continue;
    const parsed = WorkflowStateSchema.safeParse(fm);
    if (!parsed.success) {
      log(
        `[astro-product-page] features: skipping workflow-state ${file}: ${parsed.error.issues
          .map((issue: ZodIssue) => issue.path.join(".") + ":" + issue.message)
          .join("; ")}`,
      );
      continue;
    }
    states.push(parsed.data);
  }
  return states;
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

function snapshotStateFor(
  state: SnapshotState,
): ResolveTrackerDataResult["snapshotState"] {
  switch (state.kind) {
    case "absent":
      return "absent";
    case "invalid":
      return "invalid";
    case "present":
      return state.stale ? "present-stale" : "present-fresh";
  }
}

/**
 * Pure async resolver — the unit-test seam. Implements the seven-step
 * sequence from SPEC-SITE-004 §Behaviour.
 */
export async function resolveTrackerData(
  input: ResolveTrackerDataInput,
): Promise<ResolveTrackerDataResult> {
  const log = input.log ?? defaultLog;

  // Step 1 — read issues/*.md and validate frontmatter.
  const localEntries = new Map<number, ResolvedTrackerEntry>();

  if (existsSync(input.issuesDir)) {
    const files = (await readdir(input.issuesDir))
      .filter((name) => name.endsWith(".md") && name !== "README.md")
      .map((name) => resolve(input.issuesDir, name));

    for (const file of files) {
      let text: string;
      try {
        text = await readFile(file, "utf8");
      } catch (err: unknown) {
        if ((err as NodeJS.ErrnoException).code === "ENOENT") {
          log(`[astro-product-page] features: skipping ${file}: file removed during scan`);
          continue;
        }
        throw err;
      }
      const fm = parseFrontmatter(text);
      if (!fm) {
        log(`[astro-product-page] features: skipping ${file}: no frontmatter`);
        continue;
      }
      const parsed = IssueFrontmatterSchema.safeParse(fm);
      if (!parsed.success) {
        log(
          `[astro-product-page] features: skipping ${file}: ${parsed.error.issues
            .map((issue: ZodIssue) => issue.path.join(".") + ":" + issue.message)
            .join("; ")}`,
        );
        continue;
      }
      const data = parsed.data;
      // Issues created before `gh issue create` runs have null
      // `issue_number` / `github_url` (per `issues/README.md`). The tracker
      // keys by issue id and links to GitHub, so skip these until they sync.
      if (data.issue_number === null || data.github_url === null) {
        log(`[astro-product-page] features: skipping ${file}: issue not yet pushed to GitHub`);
        continue;
      }
      localEntries.set(data.issue_number, {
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
      });
    }
  } else {
    log(
      `[astro-product-page] features: issues directory missing at ${input.issuesDir}`,
    );
  }

  // Step 2 — probe snapshot.
  const snapshotResult = await resolveSnapshot({
    snapshotPath: input.snapshotPath,
    ...(input.now ? { now: input.now } : {}),
  });
  const snapshotState = snapshotStateFor(snapshotResult);
  const lastSnapshotAt =
    snapshotResult.kind === "present" ? snapshotResult.data.generated_at : null;

  if (snapshotResult.kind === "invalid") {
    log(
      `[astro-product-page] features: snapshot at ${input.snapshotPath} failed validation, proceeding without enrichment`,
    );
  }

  // Step 3 — merge enrichment (ADR-0039 precedence).
  if (snapshotResult.kind === "present") {
    for (const issue of snapshotResult.data.issues as SnapshotIssue[]) {
      const local = localEntries.get(issue.number);
      if (!local) continue; // snapshot-only entries excluded
      // Snapshot fields override local for: title, labels, milestone.
      // Local frontmatter wins for: feature_slug, type, roadmap_status, stage.
      // Snapshot-only fields added: body_excerpt, last_seen_at.
      localEntries.set(issue.number, {
        ...local,
        title: issue.title,
        labels: issue.labels ?? local.labels,
        body_excerpt: issue.body_excerpt ?? null,
        last_seen_at: issue.updated_at ?? null,
        source: "merged",
      });
    }
  }

  // Step 4 — workflowStates cross-ref (only when local stage missing).
  if (input.workflowStates.length > 0) {
    const stagesByFeature = new Map<string, WorkflowState["current_stage"]>();
    for (const state of input.workflowStates) {
      stagesByFeature.set(state.feature, state.current_stage);
    }
    for (const [number, entry] of localEntries) {
      if (entry.stage) continue;
      const fallback = stagesByFeature.get(entry.feature_slug);
      if (fallback) {
        const validStage = StageEnum.safeParse(fallback);
        if (validStage.success) {
          localEntries.set(number, { ...entry, stage: validStage.data });
        }
      }
    }
  }

  // Step 5 — already covered by snapshotState/lastSnapshotAt above.

  // Step 6 — sort.
  const entries = [...localEntries.values()].sort((a, b) => {
    const pa = ROADMAP_PRIORITY[a.roadmap_status] ?? 99;
    const pb = ROADMAP_PRIORITY[b.roadmap_status] ?? 99;
    if (pa !== pb) return pa - pb;
    return a.issue_number - b.issue_number;
  });

  return { entries, lastSnapshotAt, snapshotState };
}

export function featureTrackerLoader(opts?: Partial<FeatureTrackerOptions>): Loader {
  const merged: FeatureTrackerOptions = { ...DEFAULTS, ...(opts ?? {}) };
  return {
    name: "specorator-feature-tracker",
    async load(context: LoaderContext): Promise<void> {
      const { store, meta, logger } = context;
      store.clear();

      // Read workflow-state entries directly from `specs/<feature>/workflow-state.md`.
      // Astro 6's loader API does not expose sibling content collections to a
      // consumer, and the per-loader `meta` KV cannot be shared across loaders,
      // so we own the read. `workflow-states-loader` stays the source of truth
      // for the `workflowStates` collection that the page renders; this read
      // only feeds Step 4's stage-fallback enrichment.
      const workflowStates = await loadWorkflowStates(
        merged.specsDir,
        (message) => logger.warn(message),
      );

      const result = await resolveTrackerData({
        issuesDir: merged.issuesDir,
        snapshotPath: merged.snapshotPath,
        workflowStates,
        log: (message) => logger.warn(message),
      });

      for (const entry of result.entries) {
        // Key by `issue_number` because `check-issues.ts` does not enforce
        // unique `feature_slug` across `issues/*.md` files; using the slug
        // would let later entries overwrite earlier ones in DataStore.
        // `issue_number` is unique by construction (Map key in
        // `resolveTrackerData`). Astro's DataStore wants
        // `data: Record<string, unknown>`; the typed interface has known
        // keys only, so we widen with a cast at the boundary. Runtime
        // shape is unchanged.
        store.set({ id: String(entry.issue_number), data: entry as unknown as Record<string, unknown> });
      }

      // Surface lastSnapshotAt + snapshotState via the meta KV so
      // index.astro can render banners (TrackerSection consumer).
      meta.set("lastSnapshotAt", result.lastSnapshotAt ?? "");
      meta.set("snapshotState", result.snapshotState);
    },
  };
}
