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
 *   - Malformed `docs/backlog/*.md` frontmatter -> stderr log + entry skipped.
 *   - Snapshot absent -> `snapshotState='absent'`, all entries `source='local'`.
 *   - Snapshot invalid -> `snapshotState='invalid'`, all entries `source='local'`.
 *   - Empty entry list -> the `features` collection ends up empty; the page
 *     consumer (`index.astro`) raises EMPTY_COLLECTION_FEATURES per REQ-SITE-007.
 *   - Snapshot-only entries (no matching backlog file) -> excluded.
 */
import type { Loader, LoaderContext } from "astro/loaders";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readdir, readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { z } from "zod";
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
// `docs/backlog/` is the canonical post-migration source; the legacy
// `issues/` directory was consolidated in 2026-05 (see
// `docs/backlog/.migration-log.md`). `issuesDir` is now an opt-in legacy
// override retained for the direct `resolveTrackerData` test surface.
const defaultBacklogDir = resolve(here, "../../../../docs/backlog");
const defaultSnapshotPath = resolve(here, "../../../src/data/issues.json");
const defaultSpecsDir = resolve(here, "../../../../specs");

export interface FeatureTrackerOptions {
  /** Optional legacy `issues/` directory. Production defaults to backlog only. */
  issuesDir?: string;
  backlogDir: string;
  snapshotPath: string;
  specsDir: string;
}

const DEFAULTS: FeatureTrackerOptions = {
  backlogDir: defaultBacklogDir,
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
  /** Optional legacy `issues/` directory. When omitted or absent, backlog is read directly. */
  issuesDir?: string;
  /** Canonical backlog directory. Defaults to `docs/backlog/`. */
  backlogDir?: string;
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
  const lines = raw.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? "";
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_-]*):\s*(.*)$/);
    if (!m) continue;
    const key = m[1] as string;
    let value = (m[2] ?? "").trim();
    // YAML block-list form: `key:` on its own line followed by indented `- item`
    // lines. Required for backlog files emitted by `yaml.stringify` where
    // non-empty arrays render as block lists. Without this, `parseScalar("")`
    // returned null and the schema coerced it to an empty array — silently
    // dropping labels, aliases, tags, and other list fields.
    if (value === "") {
      const items: unknown[] = [];
      let j = i + 1;
      while (j < lines.length) {
        const next = lines[j] ?? "";
        const itemMatch = next.match(/^\s+-\s+(.*)$/);
        if (!itemMatch) break;
        let item = (itemMatch[1] ?? "").trim();
        if (options.stripInlineComments) item = stripInlineComment(item).trim();
        items.push(parseScalar(item));
        j += 1;
      }
      if (items.length > 0) {
        data[key] = items;
        i = j - 1;
        continue;
      }
    }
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

/** Zod schema for the minimal backlog frontmatter fields used by the tracker. */
const BacklogTrackerSchema = z.object({
  number: z.number().int().positive(),
  kind: z.literal("issue"),
  title: z.string().min(1),
  feature_slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  roadmap_status: z.string(),
  url: z.string().url().nullable().optional(),
  // Backlog YAML emits `labels:` with no value for empty arrays → null.
  labels: z.array(z.string()).nullable().default([]).transform((v) => v ?? []),
  stage: z.string().optional().nullable(),
});

/** Map a backlog `type` value to the narrower `FeatureTypeEnum` set. */
function mapBacklogTypeToFeatureType(
  backlogType: string,
): "feature" | "chore" | "bug" | "spike" | "docs" {
  if (backlogType === "bug") return "bug";
  if (backlogType === "docs") return "docs";
  if (backlogType === "chore") return "chore";
  if (backlogType === "spike") return "spike";
  return "feature"; // prd, task, requirement, deliverable, issue, pull-request → feature
}

/**
 * Read `docs/backlog/*.md` files and extract entries with kind=issue and a
 * non-null feature_slug into `ResolvedTrackerEntry` records. Used as a
 * fallback when the legacy `issues/` directory is absent.
 */
async function readBacklogEntries(
  backlogDir: string,
  log: (message: string) => void,
): Promise<Map<number, ResolvedTrackerEntry>> {
  const entries = new Map<number, ResolvedTrackerEntry>();
  if (!existsSync(backlogDir)) return entries;

  const files = (await readdir(backlogDir))
    .filter((name) => name.endsWith(".md") && name !== "README.md" && !name.startsWith("."))
    .map((name) => resolve(backlogDir, name));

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
    if (!fm) continue; // backlog files always have frontmatter; skip silently
    // Only include issues (not PRs) with a feature_slug.
    if (fm["kind"] !== "issue") continue;
    if (!fm["feature_slug"] || fm["feature_slug"] === null) continue;

    const parsed = BacklogTrackerSchema.safeParse(fm);
    if (!parsed.success) {
      log(
        `[astro-product-page] features: skipping backlog ${file}: ${parsed.error.issues
          .map((issue: ZodIssue) => issue.path.join(".") + ":" + issue.message)
          .join("; ")}`,
      );
      continue;
    }
    const data = parsed.data;

    // Map roadmap_status to RoadmapStatusEnum; default to 'planned' if unknown.
    const VALID_ROADMAP = new Set([
      "proposed", "planned", "in-progress", "in-review", "shipped", "cancelled", "parked",
    ]);
    const roadmapStatus = VALID_ROADMAP.has(data.roadmap_status)
      ? (data.roadmap_status as "proposed" | "planned" | "in-progress" | "in-review" | "shipped" | "cancelled" | "parked")
      : "planned";

    // Map backlog stage to StageEnum; null if not set or unrecognized.
    const VALID_STAGES = new Set([
      "idea", "research", "requirements", "design", "specification", "tasks",
      "implementation", "testing", "review", "release", "learning", "done",
    ]);
    const rawStage = data.stage ?? null;
    // Backlog uses "spec" (shorthand); map it to "specification".
    const stageNormalized = rawStage === "spec" ? "specification" : rawStage;
    const stage =
      stageNormalized && VALID_STAGES.has(stageNormalized)
        ? (stageNormalized as z.infer<typeof StageEnum>)
        : null;

    if (entries.has(data.number)) {
      log(`[astro-product-page] features: skipping ${file}: duplicate issue number ${data.number}`);
      continue;
    }
    entries.set(data.number, {
      issue_number: data.number,
      title: data.title,
      feature_slug: data.feature_slug,
      type: mapBacklogTypeToFeatureType((fm["type"] as string | undefined) ?? "issue"),
      roadmap_status: roadmapStatus,
      stage,
      github_url: data.url ?? `https://github.com/Luis85/agentic-workflow/issues/${data.number}`,
      labels: data.labels,
      body_excerpt: null,
      last_seen_at: null,
      source: "local",
    });
  }
  return entries;
}

/**
 * Pure async resolver — the unit-test seam. Implements the seven-step
 * sequence from SPEC-SITE-004 §Behaviour.
 */
export async function resolveTrackerData(
  input: ResolveTrackerDataInput,
): Promise<ResolveTrackerDataResult> {
  const log = input.log ?? defaultLog;

  // Step 1 — read entries.
  // Production reads `docs/backlog/` directly (post 2026-05 consolidation).
  // The legacy `issues/` path runs only when `issuesDir` is explicitly set
  // AND the directory exists — retained so the direct-call test surface can
  // still exercise the `IssueFrontmatterSchema` reader.
  const localEntries = new Map<number, ResolvedTrackerEntry>();

  if (input.issuesDir && existsSync(input.issuesDir)) {
    const issuesDir = input.issuesDir;
    const files = (await readdir(issuesDir))
      .filter((name) => name.endsWith(".md") && name !== "README.md")
      .map((name) => resolve(issuesDir, name));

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
    // Canonical path: read feature-tracked issues from docs/backlog/.
    const backlogDir = input.backlogDir ?? defaultBacklogDir;
    const backlogEntries = await readBacklogEntries(backlogDir, log);
    for (const [number, entry] of backlogEntries) {
      localEntries.set(number, entry);
    }
    log(
      `[astro-product-page] features: loaded ${backlogEntries.size} feature-tracked entries from ${backlogDir}`,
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
        backlogDir: merged.backlogDir,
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
