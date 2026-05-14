/**
 * Canonical backlog frontmatter schema, parser, serializer, and validator.
 *
 * Owns:
 *   - the `BacklogFrontmatter` type
 *   - REQUIRED_FIELDS / SYNC_OWNED_FIELDS / SPECORATOR_OWNED_FIELDS partitions
 *   - parse/serialize round-trip via the `yaml` package
 *   - structural validation (returns string[] of errors; empty = valid)
 *
 * @module backlog-frontmatter
 */
import { parse as parseYaml, stringify as stringifyYaml } from "yaml";
import type { BacklogKind, BacklogType } from "./backlog-type-inference.js";
import type { RoadmapStatus } from "./backlog-tags.js";

export type Stage =
  | "idea"
  | "research"
  | "requirements"
  | "design"
  | "spec"
  | "tasks"
  | "implementation"
  | "testing"
  | "review"
  | "release"
  | "learning"
  | "done";

export interface BacklogFrontmatter {
  // Identity (required)
  number: number | null;
  kind: BacklogKind;
  type: BacklogType;
  type_locked: boolean;
  title: string;
  aliases: string[];

  // GitHub state (sync-owned)
  state: "open" | "closed";
  state_reason: string | null;
  url: string | null;
  author: string | null;
  labels: string[];
  milestone: string | null;
  assignees: string[];
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  comments_count: number;
  events_count: number;
  locked: boolean;

  // Roadmap (Specorator-owned)
  feature_slug: string | null;
  stage: Stage | null;
  roadmap_status: RoadmapStatus;

  // PR-only (null for kind=issue)
  draft: boolean | null;
  merged: boolean | null;
  merged_at: string | null;
  merge_commit_sha: string | null;
  base_ref: string | null;
  head_ref: string | null;
  review_count: number | null;
  review_comments_count: number | null;
  commit_count: number | null;
  changed_files: number | null;
  additions: number | null;
  deletions: number | null;

  // Obsidian (sync-regenerated)
  tags: string[];
}

export const REQUIRED_FIELDS: ReadonlyArray<keyof BacklogFrontmatter> = [
  "number",
  "kind",
  "type",
  "type_locked",
  "title",
  "aliases",
  "state",
  "url",
  "labels",
  "assignees",
  "created_at",
  "updated_at",
  "comments_count",
  "events_count",
  "feature_slug",
  "stage",
  "roadmap_status",
  "tags",
];

export const SYNC_OWNED_FIELDS: ReadonlyArray<keyof BacklogFrontmatter> = [
  "number",
  "kind",
  "title",
  "state",
  "state_reason",
  "url",
  "author",
  "labels",
  "milestone",
  "assignees",
  "created_at",
  "updated_at",
  "closed_at",
  "comments_count",
  "events_count",
  "locked",
  "draft",
  "merged",
  "merged_at",
  "merge_commit_sha",
  "base_ref",
  "head_ref",
  "review_count",
  "review_comments_count",
  "commit_count",
  "changed_files",
  "additions",
  "deletions",
  "tags",
  "aliases",
];

export const SPECORATOR_OWNED_FIELDS: ReadonlyArray<keyof BacklogFrontmatter> = [
  "feature_slug",
  "stage",
  "roadmap_status",
];

const VALID_KIND = new Set(["issue", "pull-request"]);
const VALID_TYPE = new Set([
  "prd",
  "task",
  "requirement",
  "bug",
  "deliverable",
  "issue",
  "pull-request",
]);
const VALID_ROADMAP_STATUS = new Set([
  "planned",
  "in-progress",
  "in-review",
  "shipped",
  "cancelled",
]);
const VALID_STATE = new Set(["open", "closed"]);
const VALID_STAGE = new Set([
  "idea",
  "research",
  "requirements",
  "design",
  "spec",
  "tasks",
  "implementation",
  "testing",
  "review",
  "release",
  "learning",
  "done",
]);

export function parseBacklogFrontmatter(yaml: string): BacklogFrontmatter {
  return parseYaml(yaml) as BacklogFrontmatter;
}

export function serializeBacklogFrontmatter(fm: BacklogFrontmatter): string {
  // Stable ordering follows REQUIRED_FIELDS plus the rest in declared order.
  return stringifyYaml(fm, { lineWidth: 0 });
}

export function validateBacklogFrontmatter(
  fm: BacklogFrontmatter,
): string[] {
  const errors: string[] = [];
  if (fm === null || fm === undefined || typeof fm !== "object" || Array.isArray(fm)) {
    return [`frontmatter is not a YAML mapping (got ${fm === null ? "null" : Array.isArray(fm) ? "array" : typeof fm})`];
  }
  const raw = fm as unknown as Record<string, unknown>;

  for (const f of REQUIRED_FIELDS) {
    if (raw[f] === undefined) {
      errors.push(`missing required frontmatter key "${f}"`);
    }
  }

  // Field-type validation — presence alone is not sufficient; a YAML parser
  // may return a string for what should be a number or an array.
  if (raw["number"] !== null && raw["number"] !== undefined) {
    if (
      typeof raw["number"] !== "number" ||
      !Number.isInteger(raw["number"]) ||
      (raw["number"] as number) <= 0
    ) {
      errors.push(
        `number must be a positive integer or null, got ${JSON.stringify(raw["number"])}`,
      );
    }
  }
  if (raw["title"] !== undefined && typeof raw["title"] !== "string") {
    errors.push(`title must be a string, got ${typeof raw["title"]}`);
  }
  if (raw["created_at"] !== undefined && typeof raw["created_at"] !== "string") {
    errors.push(`created_at must be a string, got ${typeof raw["created_at"]}`);
  }
  if (raw["updated_at"] !== undefined && typeof raw["updated_at"] !== "string") {
    errors.push(`updated_at must be a string, got ${typeof raw["updated_at"]}`);
  }
  if (raw["labels"] !== undefined && !Array.isArray(raw["labels"])) {
    errors.push(`labels must be an array, got ${typeof raw["labels"]}`);
  }
  if (raw["assignees"] !== undefined && !Array.isArray(raw["assignees"])) {
    errors.push(`assignees must be an array, got ${typeof raw["assignees"]}`);
  }
  if (
    raw["comments_count"] !== undefined &&
    typeof raw["comments_count"] !== "number"
  ) {
    errors.push(
      `comments_count must be a number, got ${typeof raw["comments_count"]}`,
    );
  }
  if (
    raw["events_count"] !== undefined &&
    typeof raw["events_count"] !== "number"
  ) {
    errors.push(
      `events_count must be a number, got ${typeof raw["events_count"]}`,
    );
  }

  if (!VALID_KIND.has(fm.kind)) {
    errors.push(`invalid kind "${fm.kind}" (expected issue | pull-request)`);
  }
  if (!VALID_TYPE.has(fm.type)) {
    errors.push(
      `invalid type "${fm.type}" (expected one of prd | task | requirement | bug | deliverable | issue | pull-request)`,
    );
  }
  if (!VALID_STATE.has(fm.state)) {
    errors.push(`invalid state "${fm.state}" (expected open | closed)`);
  }
  if (!VALID_ROADMAP_STATUS.has(fm.roadmap_status)) {
    errors.push(
      `invalid roadmap_status "${fm.roadmap_status}" (expected one of planned | in-progress | in-review | shipped | cancelled)`,
    );
  }
  if (fm.stage !== null && !VALID_STAGE.has(fm.stage)) {
    errors.push(`invalid stage "${fm.stage}"`);
  }
  if (typeof fm.type_locked !== "boolean") {
    errors.push(`type_locked must be boolean, got ${typeof fm.type_locked}`);
  }
  if (!Array.isArray(fm.aliases) || !fm.aliases.includes(fm.title)) {
    errors.push(`aliases must include the title "${fm.title}"`);
  }
  if (!Array.isArray(fm.tags)) {
    errors.push("tags must be an array");
  } else {
    if (!fm.tags.some((t) => t.startsWith("kind/"))) errors.push("tags missing kind/<x> entry");
    if (!fm.tags.some((t) => t.startsWith("type/"))) errors.push("tags missing type/<x> entry");
    if (!fm.tags.some((t) => t.startsWith("status/"))) errors.push("tags missing status/<x> entry");
  }

  return errors;
}
