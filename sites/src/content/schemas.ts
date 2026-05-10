/**
 * Brand-token-bridge sibling: plain Zod schemas for the four content
 * collections + helpers consumed by `sites/src/content/config.ts` and
 * the custom loader in `sites/src/content/loaders/feature-tracker.ts`.
 *
 * Splitting the schema declarations out of `config.ts` lets unit tests
 * import them without resolving the virtual `astro:content` module
 * (which only exists inside the Astro build pipeline). `config.ts`
 * re-imports each schema and forwards it to `defineCollection`, so the
 * runtime contract is identical to the inline form used in SPEC-SITE-001.
 *
 * Implements: SPEC-SITE-001 (AdrSchema), SPEC-SITE-002 (GlossarySchema),
 * SPEC-SITE-003 (WorkflowStateSchema), SPEC-SITE-004 (IssueFrontmatterSchema +
 * SnapshotIssueSchema), SPEC-SITE-009 (SnapshotFileSchema).
 */
import { z } from "zod";

// ─────────────────────────── Enumerations ───────────────────────────

export const AdrStatusEnum = z.enum([
  "proposed",
  "accepted",
  "superseded",
  "deprecated",
  "rejected",
]);

// Mirrors `VALID_STAGES` in `scripts/check-issues.ts` and the `stage` enum
// documented in `issues/README.md` (`shipped` → release → learning → done).
export const StageEnum = z.enum([
  "idea",
  "research",
  "requirements",
  "design",
  "specification",
  "tasks",
  "implementation",
  "testing",
  "review",
  "release",
  "learning",
  "done",
]);

// "done", "paused", and "superseded" are valid per
// scripts/lib/workflow-schema.ts `workflowStatuses`; included here so the
// site loader accepts every value the script validator allows. Without
// `superseded`, workflow-state files set to that status (e.g.
// `specs/repo-adoption-track/workflow-state.md` after ADR-0030 was
// withdrawn in v0.8.0) are silently dropped from the feature tracker
// (Codex P2 on PR #478).
export const StateStatusEnum = z.enum([
  "pending",
  "active",
  "in-progress",
  "complete",
  "skipped",
  "blocked",
  "done",
  "paused",
  "superseded",
]);

export const FeatureTypeEnum = z.enum(["feature", "chore", "bug", "spike", "docs"]);

// Mirrors `VALID_ROADMAP_STATUSES` in `scripts/check-issues.ts` and the
// `roadmap_status` enum documented in `issues/README.md`. `proposed` and
// `parked` retained for non-issue tracker entries used by the Astro page.
export const RoadmapStatusEnum = z.enum([
  "proposed",
  "planned",
  "in-progress",
  "in-review",
  "shipped",
  "cancelled",
  "parked",
]);

export const ManualStatusEnum = z.enum(["draft", "active", "archived"]);

// ─────────────────────────── ADR ───────────────────────────

/**
 * SPEC-SITE-001 — `adrs` collection schema.
 *
 * Drives `getCollection('adrs')` consumed by InfoHubSection.
 */
export const AdrSchema = z.object({
  id: z.string().regex(/^ADR-\d{4}$/),
  number: z.number().int().nonnegative(),
  title: z.string().min(1).max(200),
  status: AdrStatusEnum,
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  supersedes: z.array(z.string().regex(/^ADR-\d{4}$/)).default([]),
  superseded_by: z.string().regex(/^ADR-\d{4}$/).optional(),
});

// ─────────────────────────── Glossary ───────────────────────────

/**
 * SPEC-SITE-002 — `glossary` collection schema.
 *
 * `definition` is required at parse time; the loader (config.ts) supplies a
 * fallback derived from the first non-frontmatter paragraph when the YAML
 * field is omitted (see SPEC-SITE-002 §Behaviour).
 */
export const GlossarySchema = z.object({
  term: z.string().min(1).max(120),
  slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  definition: z.string().min(1).max(280),
  aliases: z.array(z.string().min(1)).default([]),
  related: z.array(z.string().min(1)).default([]),
});

export type GlossaryEntry = z.infer<typeof GlossarySchema>;

/**
 * Detect duplicate-slug collisions across a glossary collection (EC-011).
 *
 * Returns a `Map<slug, Set<filePath>>` containing only colliding entries —
 * an empty map signals "all unique". Consumers exclude every file in any
 * non-empty entry from the rendered list and log the collision per the
 * SPEC-SITE-002 stable diagnostic format:
 *
 *   `[astro-product-page] glossary: duplicate slug "<slug>" in <fileA> and <fileB>`
 */
export function detectGlossarySlugCollisions(
  entries: ReadonlyArray<{ file: string; entry: { slug: string; [key: string]: unknown } }>,
): Map<string, Set<string>> {
  const bySlug = new Map<string, Set<string>>();
  for (const { file, entry } of entries) {
    const set = bySlug.get(entry.slug) ?? new Set<string>();
    set.add(file);
    bySlug.set(entry.slug, set);
  }
  // Drop unique slugs.
  for (const [slug, files] of [...bySlug.entries()]) {
    if (files.size < 2) bySlug.delete(slug);
  }
  return bySlug;
}

// ─────────────────────────── Workflow state ───────────────────────────

/**
 * SPEC-SITE-003 — `workflowStates` collection schema.
 *
 * Reads only YAML frontmatter from `specs/<feature>/workflow-state.md`.
 */
export const WorkflowStateSchema = z.object({
  feature: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  area: z.string().regex(/^[A-Z][A-Z0-9]*$/),
  current_stage: StageEnum,
  status: StateStatusEnum,
  last_updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  last_agent: z.string().min(1).optional(),
});

export type WorkflowState = z.infer<typeof WorkflowStateSchema>;

// ─────────────────────────── Issue frontmatter ───────────────────────────

/**
 * SPEC-SITE-004 — `issues/*.md` frontmatter schema (input to feature-tracker).
 */
// `issue_number` and `github_url` may be null in `issues/*.md` files created
// before `gh issue create` runs (see `issues/README.md` and the nullable-key
// contract in `scripts/check-issues.ts`). The feature-tracker loader skips
// entries with a null `issue_number` because the tracker keys by issue id.
export const IssueFrontmatterSchema = z.object({
  issue_number: z.number().int().positive().nullable(),
  title: z.string().min(1).max(200),
  feature_slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  type: FeatureTypeEnum,
  roadmap_status: RoadmapStatusEnum,
  stage: StageEnum.optional(),
  github_url: z.string().url().nullable(),
  labels: z.array(z.string()).default([]),
  milestone: z.string().nullable().default(null),
  assignees: z.array(z.string()).default([]),
  created_at: z.string().regex(/^\d{4}-\d{2}-\d{2}/).optional(),
  updated_at: z.string().regex(/^\d{4}-\d{2}-\d{2}/).optional(),
});

export type IssueFrontmatter = z.infer<typeof IssueFrontmatterSchema>;

// ─────────────────────────── Snapshot file ───────────────────────────

/**
 * SPEC-SITE-004 — single issue inside the snapshot JSON.
 */
export const SnapshotIssueSchema = z.object({
  number: z.number().int().positive(),
  title: z.string().min(1),
  state: z.enum(["open", "closed"]),
  html_url: z.string().url(),
  labels: z.array(z.string()).default([]),
  milestone: z.string().nullable().default(null),
  body_excerpt: z.string().max(280).nullable().default(null),
  pull_request_url: z.string().url().nullable().default(null),
  comments: z.number().int().nonnegative().default(0),
  updated_at: z.string().datetime(),
});

export type SnapshotIssue = z.infer<typeof SnapshotIssueSchema>;

/**
 * SPEC-SITE-009 — outer shape of `sites/src/data/issues.json`.
 */
export const SnapshotRateLimitSchema = z.object({
  limit: z.number().int().nonnegative(),
  remaining: z.number().int().nonnegative(),
  reset: z.string().datetime(),
});

export const SnapshotFileSchema = z.object({
  generated_at: z.string().datetime(),
  repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/),
  issues: z.array(SnapshotIssueSchema),
  rate_limit: SnapshotRateLimitSchema,
});

export type SnapshotFile = z.infer<typeof SnapshotFileSchema>;

// ─────────────────────────── Resolved tracker entry ───────────────────────────

/**
 * SPEC-SITE-004 — output shape of the custom feature-tracker loader.
 */
export interface ResolvedTrackerEntry {
  issue_number: number;
  title: string;
  feature_slug: string;
  type: z.infer<typeof FeatureTypeEnum>;
  roadmap_status: z.infer<typeof RoadmapStatusEnum>;
  stage: z.infer<typeof StageEnum> | null;
  github_url: string;
  labels: string[];
  body_excerpt: string | null;
  last_seen_at: string | null;
  source: "local" | "snapshot" | "merged";
}

export type Adr = z.infer<typeof AdrSchema>;
export type TrackerEntry = ResolvedTrackerEntry;

// ─────────────────────────── User manuals ───────────────────────────

/**
 * Product-page user manual schema.
 *
 * Reads flat frontmatter from `docs/user-manuals/*.md` so manuals remain
 * Obsidian Properties-compatible while still powering Astro cards.
 */
export const UserManualSchema = z.object({
  title: z.string().min(1).max(160),
  folder: z.literal("docs/user-manuals"),
  description: z.string().min(1).max(220),
  manual_type: z.literal("user-manual"),
  audience: z.string().min(1).max(80),
  status: ManualStatusEnum,
  product: z.string().min(1).max(80),
  content_surface: z.literal("obsidian-and-astro"),
  last_reviewed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  source_path: z.string().regex(/^docs\/user-manuals\/[a-z0-9][a-z0-9-]*\.md$/),
});

export type UserManual = z.infer<typeof UserManualSchema>;
