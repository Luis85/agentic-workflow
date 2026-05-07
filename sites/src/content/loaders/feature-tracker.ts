/**
 * SPEC-SITE-004 — `features` collection custom loader (hybrid resolver).
 *
 * Two surfaces:
 *   1. `featureTrackerLoader(opts)` — returns the Astro `Loader` registered
 *      by `sites/src/content.config.ts`. Reads workflowStates from the
 *      loader meta store (set by `workflow-states-loader`) and emits one
 *      `ResolvedTrackerEntry` per `feature_slug`.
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
import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import {
  IssueFrontmatterSchema,
  StageEnum,
  type ResolvedTrackerEntry,
  type SnapshotIssue,
  type WorkflowState,
} from "../schemas.ts";
import { resolveSnapshot, type SnapshotState } from "./snapshot-resolver.ts";

const here = dirname(fileURLToPath(import.meta.url));
const defaultIssuesDir = resolve(here, "../../../../issues");
const defaultSnapshotPath = resolve(here, "../../../src/data/issues.json");

export interface FeatureTrackerOptions {
  issuesDir: string;
  snapshotPath: string;
}

const DEFAULTS: FeatureTrackerOptions = {
  issuesDir: defaultIssuesDir,
  snapshotPath: defaultSnapshotPath,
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
  planned: 1,
  proposed: 2,
  shipped: 3,
  parked: 4,
};

function defaultLog(message: string): void {
  process.stderr.write(message + "\n");
}

function parseFrontmatter(text: string): Record<string, unknown> | null {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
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
      const text = await readFile(file, "utf8");
      const fm = parseFrontmatter(text);
      if (!fm) {
        log(`[astro-product-page] features: skipping ${file}: no frontmatter`);
        continue;
      }
      const parsed = IssueFrontmatterSchema.safeParse(fm);
      if (!parsed.success) {
        log(
          `[astro-product-page] features: skipping ${file}: ${parsed.error.issues
            .map((i) => i.path.join(".") + ":" + i.message)
            .join("; ")}`,
        );
        continue;
      }
      const data = parsed.data;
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

      // Read workflow-state entries previously stamped by
      // workflowStatesLoader. The collection is loaded into Astro's
      // content store, but the loader-context API doesn't expose
      // sibling collections directly; we read from the meta KV instead
      // (populated lazily via a JSON-stringified roundtrip).
      const workflowStatesJson = meta.get("workflowStates");
      let workflowStates: WorkflowState[] = [];
      if (workflowStatesJson) {
        try {
          workflowStates = JSON.parse(workflowStatesJson) as WorkflowState[];
        } catch {
          /* tolerated: cross-ref fallback simply skipped */
        }
      }

      const result = await resolveTrackerData({
        issuesDir: merged.issuesDir,
        snapshotPath: merged.snapshotPath,
        workflowStates,
        log: (message) => logger.warn(message),
      });

      for (const entry of result.entries) {
        // Astro's DataStore wants `data: Record<string, unknown>`; the typed
        // interface has known keys only, so we widen with a cast at the
        // boundary. Runtime shape is unchanged.
        store.set({ id: entry.feature_slug, data: entry as unknown as Record<string, unknown> });
      }

      // Surface lastSnapshotAt + snapshotState via the meta KV so
      // index.astro can render banners (TrackerSection consumer).
      meta.set("lastSnapshotAt", result.lastSnapshotAt ?? "");
      meta.set("snapshotState", result.snapshotState);
    },
  };
}
