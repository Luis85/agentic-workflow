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
  StageEnum,
  WorkflowStateSchema,
  type ResolvedTrackerEntry,
  type SnapshotIssue,
  type WorkflowState,
} from "../schemas.ts";
import { resolveSnapshot, type SnapshotState } from "./snapshot-resolver.ts";

const here = dirname(fileURLToPath(import.meta.url));
const defaultBacklogDir = resolve(here, "../../../../docs/backlog");
const defaultSnapshotPath = resolve(here, "../../../src/data/issues.json");
const defaultSpecsDir = resolve(here, "../../../../specs");

export interface FeatureTrackerOptions {
  backlogDir: string;
  snapshotPath: string;
  specsDir: string;
  /** Optional legacy fallback directory (`issues/`). When provided and the
   *  backlog yields no entries, `featureTrackerLoader` falls back to reading
   *  this directory using the pre-backlog frontmatter format. */
  issuesDir?: string;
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
  /** Canonical backlog directory. Defaults to `docs/backlog/`. */
  backlogDir?: string;
  /**
   * Legacy fallback directory (`issues/`). When provided and backlog yields
   * no entries, the loader falls back to reading this directory using the
   * pre-backlog frontmatter format. Pass explicitly in tests or for repos
   * that still carry a legacy `issues/` folder alongside `docs/backlog/`.
   */
  issuesDir?: string;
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

/**
 * Zod schema for the legacy `issues/*.md` frontmatter format.
 *
 * Legacy files use `issue_number` (not `number`), `github_url` (not `url`),
 * and do not carry a `kind` field. The `feature_slug` field is still required
 * — files without it are skipped by the caller before this schema is applied.
 */
const LegacyIssueTrackerSchema = z.object({
  issue_number: z.number().int().positive(),
  title: z.string().min(1),
  feature_slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  roadmap_status: z.string(),
  github_url: z.string().url().nullable().optional(),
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
 * non-null feature_slug into `ResolvedTrackerEntry` records — the canonical
 * source for the feature tracker.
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
 * Read legacy `issues/*.md` files using the pre-backlog frontmatter format.
 *
 * Legacy files use `issue_number` (not `number`) and `github_url` (not `url`)
 * and carry no `kind` field. Any file that has a non-null `feature_slug` is
 * included — the `kind` requirement that guards `readBacklogEntries` is
 * intentionally absent here.
 */
async function readLegacyIssueEntries(
  issuesDir: string,
  log: (message: string) => void,
): Promise<Map<number, ResolvedTrackerEntry>> {
  const entries = new Map<number, ResolvedTrackerEntry>();
  if (!existsSync(issuesDir)) return entries;

  const files = (await readdir(issuesDir))
    .filter((name) => name.endsWith(".md") && name !== "README.md" && !name.startsWith("."))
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
    if (!fm) continue;
    // Only include files with a feature_slug (the primary filter for legacy issues).
    if (!fm["feature_slug"] || fm["feature_slug"] === null) continue;

    const parsed = LegacyIssueTrackerSchema.safeParse(fm);
    if (!parsed.success) {
      log(
        `[astro-product-page] features: skipping legacy issue ${file}: ${parsed.error.issues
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

    // Map stage; null if not set or unrecognized.
    const VALID_STAGES = new Set([
      "idea", "research", "requirements", "design", "specification", "tasks",
      "implementation", "testing", "review", "release", "learning", "done",
    ]);
    const rawStage = data.stage ?? null;
    const stageNormalized = rawStage === "spec" ? "specification" : rawStage;
    const stage =
      stageNormalized && VALID_STAGES.has(stageNormalized)
        ? (stageNormalized as z.infer<typeof StageEnum>)
        : null;

    if (entries.has(data.issue_number)) {
      log(`[astro-product-page] features: skipping ${file}: duplicate issue number ${data.issue_number}`);
      continue;
    }
    const github_url = data.github_url;
    if (!github_url) {
      log(`[astro-product-page] features: skipping legacy issue ${file}: missing github_url`);
      continue;
    }

    // Warn if the raw `type` field is present but not a recognised value;
    // `mapBacklogTypeToFeatureType` silently defaults unknowns to 'feature'.
    const knownTypes = ["feature", "bug", "chore", "docs", "spike"];
    const rawType = fm["type"] as string | undefined;
    if (rawType !== undefined && !knownTypes.includes(rawType)) {
      log(`[feature-tracker] unknown type '${rawType}' in ${file}, defaulting to 'feature'`);
    }

    entries.set(data.issue_number, {
      issue_number: data.issue_number,
      title: data.title,
      feature_slug: data.feature_slug,
      type: mapBacklogTypeToFeatureType(rawType ?? "issue"),
      roadmap_status: roadmapStatus,
      stage,
      github_url,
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

  // Step 1 — read feature-tracked entries from docs/backlog/.
  // If backlog is absent or yields no entries and issuesDir was explicitly
  // provided, fall back to that legacy directory.
  const backlogDir = input.backlogDir ?? defaultBacklogDir;
  let localEntries = await readBacklogEntries(backlogDir, log);
  log(
    `[astro-product-page] features: loaded ${localEntries.size} feature-tracked entries from ${backlogDir}`,
  );

  if (localEntries.size === 0 && input.issuesDir !== undefined) {
    const issuesDir = input.issuesDir;
    if (existsSync(issuesDir)) {
      log(
        `[astro-product-page] features: backlog empty or absent; falling back to legacy ${issuesDir}`,
      );
      localEntries = await readLegacyIssueEntries(issuesDir, log);
      log(
        `[astro-product-page] features: loaded ${localEntries.size} feature-tracked entries from ${issuesDir}`,
      );
    }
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
        backlogDir: merged.backlogDir,
        snapshotPath: merged.snapshotPath,
        workflowStates,
        issuesDir: merged.issuesDir,
        log: (message) => logger.warn(message),
      });

      for (const entry of result.entries) {
        // Key by `issue_number` because backlog files do not enforce unique
        // `feature_slug`; using the slug would let later entries overwrite
        // earlier ones in DataStore. `issue_number` is unique by construction
        // (Map key in `readBacklogEntries`). Astro's DataStore wants
        // `data: Record<string, unknown>`; the typed interface has known keys
        // only, so we widen with a cast at the boundary. Runtime shape
        // unchanged.
        store.set({ id: String(entry.issue_number), data: entry as unknown as Record<string, unknown> });
      }

      // Surface lastSnapshotAt + snapshotState via the meta KV so
      // index.astro can render banners (TrackerSection consumer).
      meta.set("lastSnapshotAt", result.lastSnapshotAt ?? "");
      meta.set("snapshotState", result.snapshotState);
    },
  };
}
