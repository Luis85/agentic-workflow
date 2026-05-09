/**
 * Astro content collection registry — SPEC-SITE-001..004.
 *
 * Wires the collections consumed by `sites/src/pages/index.astro`:
 *   - `adrs`           — glob loader over `docs/adr/*.md`.
 *   - `glossary`       — glob loader over `docs/glossary/*.md`.
 *   - `workflowStates` — glob loader over `specs/<feature>/workflow-state.md`.
 *   - `features`       — custom hybrid loader (issues/*.md + snapshot JSON +
 *                        workflowStates cross-ref) per ADR-0039 / SPEC-SITE-004.
 *   - `userManuals`    — glob loader over `docs/user-manuals/*.md`.
 *
 * Schemas live in the sibling `schemas.ts` module so unit tests can import
 * them without resolving the virtual `astro:content` runtime — see
 * `tests/scripts/sites-schemas.test.ts`. The runtime contract is identical:
 * each `defineCollection` here forwards the imported Zod schema unchanged.
 *
 * Empty-collection guards are enforced by REQ-SITE-007 in the page consumer
 * layer (`src/pages/index.astro`) — a build aborts non-zero with a stable
 * stderr diagnostic when any required collection returns zero entries.
 */
import { defineCollection } from "astro:content";
import { featureTrackerLoader } from "./content/loaders/feature-tracker.ts";
import { glossaryLoader } from "./content/loaders/glossary-loader.ts";
import { adrLoader } from "./content/loaders/adr-loader.ts";
import { workflowStatesLoader } from "./content/loaders/workflow-states-loader.ts";
import { userManualsLoader } from "./content/loaders/user-manuals-loader.ts";

// Custom loader because SPEC-SITE-001 requires deriving `id`, `number`, and
// `slug` from the filename when frontmatter omits them — the stock `glob`
// loader cannot inject derived fields before validation.
const adrs = defineCollection({
  loader: adrLoader(),
});

// `glossary` uses a custom loader because SPEC-SITE-002's `definition`
// fallback must read each file's body — the stock `glob` loader only
// surfaces frontmatter to the Zod schema. The custom loader also enforces
// EC-011 duplicate-slug detection at load time.
const glossary = defineCollection({
  loader: glossaryLoader(),
});

// Custom loader because SPEC-SITE-003 requires soft-skip semantics
// (`INVALID_STAGE_ENUM`): an entry whose `current_stage`/`status` falls
// outside its enum is excluded with a stderr log, not a build abort. The
// stock `glob` loader hard-fails on first schema mismatch.
const workflowStates = defineCollection({
  loader: workflowStatesLoader(),
});

const features = defineCollection({
  loader: featureTrackerLoader(),
});

const userManuals = defineCollection({
  loader: userManualsLoader(),
});

export const collections = {
  adrs,
  glossary,
  workflowStates,
  features,
  userManuals,
};

// Re-export the plain schemas + types so component code can import them
// without a second hop through `./schemas`.
export {
  AdrSchema,
  AdrStatusEnum,
  GlossarySchema,
  WorkflowStateSchema,
  StageEnum,
  StateStatusEnum,
  FeatureTypeEnum,
  RoadmapStatusEnum,
  ManualStatusEnum,
  UserManualSchema,
  IssueFrontmatterSchema,
  SnapshotIssueSchema,
  SnapshotFileSchema,
  SnapshotRateLimitSchema,
  detectGlossarySlugCollisions,
} from "./content/schemas.ts";
export type {
  Adr,
  GlossaryEntry,
  WorkflowState,
  IssueFrontmatter,
  SnapshotIssue,
  SnapshotFile,
  ResolvedTrackerEntry,
  TrackerEntry,
  UserManual,
} from "./content/schemas.ts";
