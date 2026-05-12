/**
 * Deterministic tag generation for backlog records.
 *
 * Output order:
 *   labels (verbatim) → kind/<kind> → type/<type> → status/<status>
 *   → milestone/<milestone> (only when non-null)
 *
 * Deduplication preserves first-occurrence order so that user-meaningful
 * label tags appear before machine-generated ones.
 *
 * @module backlog-tags
 */
import type { BacklogKind, BacklogType } from "./backlog-type-inference.js";

export type RoadmapStatus =
  | "planned"
  | "in-progress"
  | "in-review"
  | "shipped"
  | "cancelled";

export interface GenerateTagsInput {
  labels: ReadonlyArray<string>;
  kind: BacklogKind;
  type: BacklogType;
  roadmapStatus: RoadmapStatus;
  milestone: string | null;
}

export function generateTags(input: GenerateTagsInput): string[] {
  const out: string[] = [
    ...input.labels,
    `kind/${input.kind}`,
    `type/${input.type}`,
    `status/${input.roadmapStatus}`,
  ];
  if (input.milestone) out.push(`milestone/${input.milestone}`);

  const seen = new Set<string>();
  const deduped: string[] = [];
  for (const tag of out) {
    if (!seen.has(tag)) {
      seen.add(tag);
      deduped.push(tag);
    }
  }
  return deduped;
}
