/**
 * Pure plan-builder for sync-backlog.
 *
 * Inputs: GitHub items (issues + PRs) + local files (parsed frontmatter + body)
 *         + BacklogConfig.
 * Output: array of SyncAction { action: create|update|rename|noop, ... }.
 *
 * Side-effect-free; tested in isolation. The thin sync-backlog.ts script
 * is responsible only for `gh` calls, file I/O, and dispatching these actions.
 *
 * @module backlog-sync-core
 */
import { deriveSlug } from "./backlog-slug.js";
import { inferType } from "./backlog-type-inference.js";
import { generateTags, type RoadmapStatus } from "./backlog-tags.js";
import type { BacklogConfig } from "./backlog-config.js";
import type { BacklogFrontmatter, Stage } from "./backlog-frontmatter.js";
import type { BacklogKind } from "./backlog-type-inference.js";

export interface GhItem {
  kind: BacklogKind;
  number: number;
  title: string;
  state: "open" | "closed";
  state_reason: string | null;
  url: string;
  author: string | null;
  labels: string[];
  milestone: string | null;
  assignees: string[];
  body: string;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  // null means "not fetched by this sync run"; the REST list endpoint may not
  // return a reliable value. Treat null as "preserve the existing value."
  comments_count: number | null;
  // null means "not fetched by this sync run"; only the archive workflow
  // populates real event totals. Treat null as "preserve the existing value."
  events_count: number | null;
  locked: boolean;
  // PR-only:
  draft?: boolean;
  merged?: boolean;
  merged_at?: string | null;
  merge_commit_sha?: string | null;
  base_ref?: string | null;
  head_ref?: string | null;
  review_count?: number;
  review_comments_count?: number;
  commit_count?: number;
  changed_files?: number;
  additions?: number;
  deletions?: number;
}

export interface LocalFile {
  filePath: string;
  slug: string;
  frontmatter: BacklogFrontmatter;
  body: string;
}

export interface PlaceholderHint {
  slug: string;
  featureSlug: string | null;
}

export type SyncAction =
  | { action: "create"; targetSlug: string; nextFrontmatter: BacklogFrontmatter; nextBody: string; ghNumber: number }
  | { action: "update"; targetSlug: string; nextFrontmatter: BacklogFrontmatter; nextBody: string; ghNumber: number }
  | { action: "rename"; fromSlug: string; targetSlug: string; nextFrontmatter: BacklogFrontmatter; nextBody: string; ghNumber: number }
  | { action: "noop"; targetSlug: string; ghNumber: number };

export interface PlanInput {
  ghItems: ReadonlyArray<GhItem>;
  localFiles: ReadonlyArray<LocalFile>;
  config: BacklogConfig;
  placeholderHints?: ReadonlyArray<PlaceholderHint>;
}

function deriveRoadmapStatus(
  state: "open" | "closed",
  labels: string[],
  stateReason: string | null,
  merged?: boolean,
): RoadmapStatus {
  const set = new Set(labels.map((l) => l.toLowerCase()));
  if (set.has("shipped") || set.has("released")) return "shipped";
  if (set.has("in-review") || set.has("review")) return "in-review";
  if (set.has("in-progress") || set.has("wip")) return "in-progress";
  if (state === "closed") {
    if (merged === true || stateReason?.toLowerCase() === "completed") return "shipped";
    return "cancelled";
  }
  return "planned";
}

function buildNextFrontmatter(
  gh: GhItem,
  prev: BacklogFrontmatter | undefined,
  cfg: BacklogConfig,
): BacklogFrontmatter {
  const type = inferType(
    {
      kind: gh.kind,
      labels: gh.labels,
      typeLocked: prev?.type_locked ?? false,
      currentType: prev?.type,
    },
    cfg,
  );

  const roadmap_status: RoadmapStatus =
    prev?.roadmap_status ?? deriveRoadmapStatus(gh.state, gh.labels, gh.state_reason, gh.merged);

  const aliases = prev?.aliases?.includes(gh.title)
    ? prev.aliases
    : [gh.title, ...(prev?.aliases ?? []).filter((a) => a !== gh.title)];

  const fm: BacklogFrontmatter = {
    number: gh.number,
    kind: gh.kind,
    type,
    type_locked: prev?.type_locked ?? false,
    title: gh.title,
    aliases,
    state: gh.state,
    state_reason: gh.state_reason,
    url: gh.url,
    author: gh.author,
    labels: [...gh.labels],
    milestone: gh.milestone,
    assignees: [...gh.assignees],
    created_at: gh.created_at,
    updated_at: gh.updated_at,
    closed_at: gh.closed_at,
    // Use the API value when it is an explicit number (including 0). Only fall
    // back to the previous value when the API returned null or undefined, which
    // signals "not fetched / unknown" rather than a genuine zero. This avoids
    // permanent drift when an issue's comment count genuinely reaches 0 while
    // still protecting against list-endpoint truncation that omits the field.
    comments_count: gh.comments_count != null ? gh.comments_count : (prev?.comments_count ?? 0),
    // events_count is not fetched by sync (only by the archive workflow).
    // When gh.events_count is null (the "not fetched" sentinel), preserve the
    // existing archived value; default to 0 for newly created items.
    events_count: gh.events_count != null ? gh.events_count : (prev?.events_count ?? 0),
    locked: gh.locked,
    feature_slug: prev?.feature_slug ?? null,
    stage: (prev?.stage ?? null) as Stage | null,
    roadmap_status,
    draft: gh.draft ?? null,
    merged: gh.merged ?? null,
    merged_at: gh.merged_at ?? null,
    merge_commit_sha: gh.merge_commit_sha ?? null,
    base_ref: gh.base_ref ?? null,
    head_ref: gh.head_ref ?? null,
    // review_count, review_comments_count, commit_count are enriched by the
    // archive workflow (gh pr view) but not fetched by sync (gh pr list).
    // Preserve existing values; nullify only for newly created items.
    review_count: gh.review_count ?? prev?.review_count ?? null,
    review_comments_count: gh.review_comments_count ?? prev?.review_comments_count ?? null,
    commit_count: gh.commit_count ?? prev?.commit_count ?? null,
    // additions/deletions/changed_files are not returned by the `/pulls`
    // REST list endpoint used by `sync:backlog` (only the per-PR detail
    // endpoint surfaces them). Preserve the existing value so previously
    // populated PR diff stats survive subsequent syncs; nullify only for
    // newly created items.
    changed_files: gh.changed_files ?? prev?.changed_files ?? null,
    additions: gh.additions ?? prev?.additions ?? null,
    deletions: gh.deletions ?? prev?.deletions ?? null,
    tags: [],
  };

  fm.tags = generateTags({
    labels: fm.labels,
    kind: fm.kind,
    type: fm.type,
    roadmapStatus: fm.roadmap_status,
    milestone: fm.milestone,
  });

  return fm;
}

function frontmatterEqual(a: BacklogFrontmatter, b: BacklogFrontmatter): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function planBacklogSync(input: PlanInput): SyncAction[] {
  const { ghItems, localFiles, config, placeholderHints = [] } = input;

  const localByNumber = new Map<number, LocalFile>();
  const placeholders: LocalFile[] = [];
  for (const lf of localFiles) {
    if (lf.frontmatter.number !== null && lf.frontmatter.number > 0) {
      const collision = localByNumber.get(lf.frontmatter.number);
      if (collision) {
        throw new Error(
          `Duplicate backlog number ${lf.frontmatter.number}: "${collision.filePath}" and "${lf.filePath}"`,
        );
      }
      localByNumber.set(lf.frontmatter.number, lf);
    } else {
      placeholders.push(lf);
    }
  }

  const out: SyncAction[] = [];

  for (const gh of ghItems) {
    const titleSlug = deriveSlug(gh.title);

    // 1. Try to match a placeholder file by feature_slug or by derived slug.
    // Strip any leading number prefix (e.g. "0000-") from h.slug so callers can
    // forward the raw filename slug without a separate normalization step.
    const placeholderHint = placeholderHints.find(
      (h) =>
        h.slug.replace(/^\d+-/, '') === titleSlug ||
        (h.featureSlug &&
          new RegExp(`(?<![a-zA-Z0-9-])${h.featureSlug}(?![a-zA-Z0-9-])`).test(gh.body)),
    );
    const placeholder = placeholderHint
      ? placeholders.find(
          (p) =>
            (placeholderHint.featureSlug &&
              p.frontmatter.feature_slug === placeholderHint.featureSlug) ||
            p.slug === `0000-${titleSlug}`,
        )
      : placeholders.find((p) => p.slug === `0000-${titleSlug}`);

    if (placeholder) {
      const next = buildNextFrontmatter(gh, placeholder.frontmatter, config);
      out.push({
        action: "rename",
        fromSlug: placeholder.slug,
        targetSlug: `${gh.number}-${titleSlug}`,
        nextFrontmatter: next,
        nextBody: gh.body,
        ghNumber: gh.number,
      });
      // remove from placeholder pool so it can't match twice
      placeholders.splice(placeholders.indexOf(placeholder), 1);
      continue;
    }

    // 2. Existing real-numbered file?
    const existing = localByNumber.get(gh.number);
    if (existing) {
      const next = buildNextFrontmatter(gh, existing.frontmatter, config);
      const slug = existing.slug; // slug is locked at first sync
      if (frontmatterEqual(existing.frontmatter, next) && existing.body === gh.body) {
        out.push({ action: "noop", targetSlug: slug, ghNumber: gh.number });
      } else {
        out.push({
          action: "update",
          targetSlug: slug,
          nextFrontmatter: next,
          nextBody: gh.body,
          ghNumber: gh.number,
        });
      }
      continue;
    }

    // 3. Create new
    const next = buildNextFrontmatter(gh, undefined, config);
    out.push({
      action: "create",
      targetSlug: `${gh.number}-${titleSlug}`,
      nextFrontmatter: next,
      nextBody: gh.body,
      ghNumber: gh.number,
    });
  }

  return out;
}
