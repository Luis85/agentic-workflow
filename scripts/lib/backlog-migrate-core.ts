/**
 * Pure transform from any of the three legacy frontmatter shapes
 * (archive issue, archive PR, ADR-0031 roadmap mirror) to the canonical
 * BacklogFrontmatter shape.
 *
 * @module backlog-migrate-core
 */
import { parse as parseYaml } from "yaml";
import { generateTags } from "./backlog-tags.js";
import type { BacklogFrontmatter, Stage } from "./backlog-frontmatter.js";
import type { RoadmapStatus } from "./backlog-tags.js";

export type OldShape = "archive-issue" | "archive-pr" | "roadmap-mirror" | "unknown";

function readFm(text: string): Record<string, unknown> {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  return (parseYaml(m[1]) as Record<string, unknown>) ?? {};
}

export function detectOldShape(text: string): OldShape {
  const fm = readFm(text);
  if (fm.record_type === "issue") return "archive-issue";
  if (fm.record_type === "pull_request") return "archive-pr";
  if ("issue_number" in fm && "feature_slug" in fm) return "roadmap-mirror";
  return "unknown";
}

function asString(v: unknown): string | null {
  if (typeof v === "string" && v.length > 0 && v !== "null") return v;
  return null;
}

function asArray(v: unknown): string[] {
  return Array.isArray(v) ? (v as string[]) : [];
}

function asInt(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function deriveRoadmapStatusFallback(state: string, labels: string[]): RoadmapStatus {
  const set = new Set(labels.map((l) => l.toLowerCase()));
  if (set.has("shipped") || set.has("released")) return "shipped";
  if (set.has("in-review") || set.has("review")) return "in-review";
  if (set.has("in-progress") || set.has("wip")) return "in-progress";
  if (state === "closed") return "cancelled";
  return "planned";
}

export function migrateOldFrontmatter(text: string): BacklogFrontmatter {
  const shape = detectOldShape(text);
  const fm = readFm(text);

  if (shape === "roadmap-mirror") {
    const number = asInt(fm.issue_number);
    const title = (asString(fm.title) ?? "Untitled").toString();
    const labels = asArray(fm.labels);
    const url = asString(fm.github_url);
    const roadmap_status =
      (asString(fm.roadmap_status) as RoadmapStatus | null) ??
      deriveRoadmapStatusFallback("open", labels);
    const stage = (asString(fm.stage) as Stage | null) ?? null;
    const out: BacklogFrontmatter = {
      number,
      kind: "issue",
      type: (asString(fm.type) as never) ?? "issue",
      type_locked: false,
      title,
      aliases: [title],
      state: roadmap_status === "shipped" || roadmap_status === "cancelled" ? "closed" : "open",
      state_reason: null,
      url,
      author: null,
      labels: [...labels],
      milestone: asString(fm.milestone),
      assignees: asArray(fm.assignees),
      created_at: (asString(fm.created_at) ?? "1970-01-01") as string,
      updated_at: (asString(fm.updated_at) ?? "1970-01-01") as string,
      closed_at: null,
      comments_count: 0,
      events_count: 0,
      locked: false,
      feature_slug: asString(fm.feature_slug),
      stage,
      roadmap_status,
      draft: null,
      merged: null,
      merged_at: null,
      merge_commit_sha: null,
      base_ref: null,
      head_ref: null,
      review_count: null,
      review_comments_count: null,
      commit_count: null,
      changed_files: null,
      additions: null,
      deletions: null,
      tags: [],
    };
    out.tags = generateTags({
      labels: out.labels,
      kind: out.kind,
      type: out.type,
      roadmapStatus: out.roadmap_status,
      milestone: out.milestone,
    });
    return out;
  }

  // archive shapes share most fields
  const kind = shape === "archive-pr" ? "pull-request" : "issue";
  const title = (asString(fm.title) ?? "Untitled").toString();
  const labels = asArray(fm.labels);
  const state = (asString(fm.state) === "closed" ? "closed" : "open") as "open" | "closed";
  const out: BacklogFrontmatter = {
    number: asInt(fm.number),
    kind,
    type: kind,
    type_locked: false,
    title,
    aliases: [title],
    state,
    state_reason: asString(fm.state_reason),
    url: asString(fm.url),
    author: asString(fm.author),
    labels: [...labels],
    milestone: asString(fm.milestone),
    assignees: asArray(fm.assignees),
    created_at: (asString(fm.created_at) ?? "1970-01-01") as string,
    updated_at: (asString(fm.updated_at) ?? "1970-01-01") as string,
    closed_at: asString(fm.closed_at),
    comments_count: asInt(fm.comments_count) ?? 0,
    events_count: asInt(fm.events_count) ?? 0,
    locked: fm.locked === true,
    feature_slug: null,
    stage: null,
    roadmap_status: deriveRoadmapStatusFallback(state, labels),
    draft: kind === "pull-request" ? (fm.draft === true) : null,
    merged: kind === "pull-request" ? (fm.merged === true) : null,
    merged_at: kind === "pull-request" ? asString(fm.merged_at) : null,
    merge_commit_sha: kind === "pull-request" ? asString(fm.merge_commit_sha) : null,
    base_ref: kind === "pull-request" ? asString(fm.base_ref) : null,
    head_ref: kind === "pull-request" ? asString(fm.head_ref) : null,
    review_count: kind === "pull-request" ? asInt(fm.review_count) : null,
    review_comments_count: kind === "pull-request" ? asInt(fm.review_comments_count) : null,
    commit_count: kind === "pull-request" ? asInt(fm.commit_count) : null,
    changed_files: kind === "pull-request" ? asInt(fm.changed_files) : null,
    additions: kind === "pull-request" ? asInt(fm.additions) : null,
    deletions: kind === "pull-request" ? asInt(fm.deletions) : null,
    tags: [],
  };
  out.tags = generateTags({
    labels: out.labels,
    kind: out.kind,
    type: out.type,
    roadmapStatus: out.roadmap_status,
    milestone: out.milestone,
  });
  return out;
}
