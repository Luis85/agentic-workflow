import { test, expect } from "vitest";
import {
  parseBacklogFrontmatter,
  serializeBacklogFrontmatter,
  validateBacklogFrontmatter,
  REQUIRED_FIELDS,
  SYNC_OWNED_FIELDS,
  SPECORATOR_OWNED_FIELDS,
  type BacklogFrontmatter,
} from "../../scripts/lib/backlog-frontmatter.js";

const sample: BacklogFrontmatter = {
  number: 183,
  kind: "issue",
  type: "bug",
  type_locked: false,
  title: "Sample title",
  aliases: ["Sample title"],
  state: "open",
  state_reason: null,
  url: "https://github.com/Luis85/agentic-workflow/issues/183",
  author: "Luis85",
  labels: ["bug", "P2"],
  milestone: null,
  assignees: [],
  created_at: "2026-05-02T10:27:01Z",
  updated_at: "2026-05-08T09:51:45Z",
  closed_at: null,
  comments_count: 0,
  events_count: 0,
  locked: false,
  feature_slug: null,
  stage: null,
  roadmap_status: "planned",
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
  tags: ["bug", "P2", "kind/issue", "type/bug", "status/planned"],
};

test("serializeBacklogFrontmatter and parseBacklogFrontmatter round-trip", () => {
  const yaml = serializeBacklogFrontmatter(sample);
  const parsed = parseBacklogFrontmatter(yaml);
  expect(parsed).toEqual(sample);
});

test("REQUIRED_FIELDS includes identity and timestamps", () => {
  expect(REQUIRED_FIELDS).toContain("number");
  expect(REQUIRED_FIELDS).toContain("kind");
  expect(REQUIRED_FIELDS).toContain("type");
  expect(REQUIRED_FIELDS).toContain("title");
  expect(REQUIRED_FIELDS).toContain("created_at");
  expect(REQUIRED_FIELDS).toContain("updated_at");
});

test("SYNC_OWNED_FIELDS and SPECORATOR_OWNED_FIELDS partition", () => {
  // No overlap between sync-owned and Specorator-owned.
  for (const f of SYNC_OWNED_FIELDS) {
    expect(SPECORATOR_OWNED_FIELDS).not.toContain(f);
  }
  // Specorator-owned fields are exactly: feature_slug, stage, roadmap_status.
  expect(new Set(SPECORATOR_OWNED_FIELDS)).toEqual(
    new Set(["feature_slug", "stage", "roadmap_status"]),
  );
});

test("validateBacklogFrontmatter rejects unknown kind", () => {
  const errors = validateBacklogFrontmatter({ ...sample, kind: "epic" as never });
  expect(errors.some((e) => e.includes("kind"))).toBe(true);
});

test("validateBacklogFrontmatter rejects roadmap_status outside enum", () => {
  const errors = validateBacklogFrontmatter({ ...sample, roadmap_status: "blocked" as never });
  expect(errors.some((e) => e.includes("roadmap_status"))).toBe(true);
});

test("validateBacklogFrontmatter rejects aliases missing title", () => {
  const errors = validateBacklogFrontmatter({ ...sample, aliases: [] });
  expect(errors.some((e) => e.includes("aliases"))).toBe(true);
});

test("validateBacklogFrontmatter rejects tags missing kind/type/status", () => {
  const errors = validateBacklogFrontmatter({ ...sample, tags: ["bug"] });
  expect(errors.some((e) => e.includes("kind/"))).toBe(true);
  expect(errors.some((e) => e.includes("type/"))).toBe(true);
  expect(errors.some((e) => e.includes("status/"))).toBe(true);
});

test("validateBacklogFrontmatter rejects type outside enum (Codex P2)", () => {
  const errors = validateBacklogFrontmatter({
    ...sample,
    type: "definitely-not-valid" as never,
  });
  expect(errors.some((e) => e.includes('invalid type "definitely-not-valid"'))).toBe(true);
});

test("validateBacklogFrontmatter rejects type_locked non-boolean", () => {
  const errors = validateBacklogFrontmatter({ ...sample, type_locked: "yes" as never });
  expect(errors.some((e) => e.includes("type_locked"))).toBe(true);
});

test("validateBacklogFrontmatter accepts a valid sample", () => {
  expect(validateBacklogFrontmatter(sample)).toEqual([]);
});

test("validateBacklogFrontmatter returns structured error for null frontmatter (empty YAML block)", () => {
  const errors = validateBacklogFrontmatter(null as never);
  expect(errors).toHaveLength(1);
  expect(errors[0]).toMatch(/not a YAML mapping/);
});

test("validateBacklogFrontmatter returns structured error for non-object frontmatter", () => {
  const errors = validateBacklogFrontmatter("just a string" as never);
  expect(errors).toHaveLength(1);
  expect(errors[0]).toMatch(/not a YAML mapping/);
});
