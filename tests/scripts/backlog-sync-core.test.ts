import { test, expect } from "vitest";
import { planBacklogSync, type GhItem, type LocalFile } from "../../scripts/lib/backlog-sync-core.js";
import type { BacklogConfig, BacklogContentType } from "../../scripts/lib/backlog-config.js";
import { generateTags } from "../../scripts/lib/backlog-tags.js";

const cfg: BacklogConfig = Object.freeze({
  typePriority: ["bug", "prd", "requirement", "task", "deliverable"] as ReadonlyArray<BacklogContentType>,
  labelAliases: new Map<BacklogContentType, ReadonlyArray<string>>([
    ["bug", ["bug"]],
    ["prd", ["prd"]],
    ["requirement", ["requirement"]],
    ["task", ["task"]],
    ["deliverable", ["deliverable"]],
  ]),
});

// comments_count is null here because toGhItem emits null as the
// "not fetched by this run" sentinel for that field. buildNextFrontmatter
// resolves null → prev value → 0 when building the output frontmatter.
// events_count uses 0 (not null) as its sentinel; GhItem.events_count is
// typed as `number` and sync-backlog always emits 0 for it.
const ghIssue: GhItem = {
  kind: "issue",
  number: 100,
  title: "Sample issue",
  state: "open",
  state_reason: null,
  url: "https://github.com/Luis85/agentic-workflow/issues/100",
  author: "Luis85",
  labels: ["bug", "P2"],
  milestone: null,
  assignees: [],
  body: "issue body",
  created_at: "2026-05-01T00:00:00Z",
  updated_at: "2026-05-02T00:00:00Z",
  closed_at: null,
  comments_count: null,
  events_count: 0,
  locked: false,
};

function buildBaseFrontmatter(gh: GhItem) {
  return {
    number: gh.number,
    kind: gh.kind,
    type: "bug" as const,
    type_locked: false,
    title: gh.title,
    aliases: [gh.title],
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
    // comments_count null resolves to 0 (no prior value) in buildNextFrontmatter
    comments_count: gh.comments_count ?? 0,
    // events_count is always a number; 0 means "not fetched" (sentinel)
    events_count: gh.events_count,
    locked: gh.locked,
    feature_slug: null,
    stage: null,
    roadmap_status: "planned" as const,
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
    tags: generateTags({
      labels: gh.labels,
      kind: gh.kind,
      type: "bug",
      roadmapStatus: "planned",
      milestone: gh.milestone,
    }),
  };
}

test("planBacklogSync creates a new file when no local match", () => {
  const plan = planBacklogSync({ ghItems: [ghIssue], localFiles: [], config: cfg });
  expect(plan).toHaveLength(1);
  expect(plan[0].action).toBe("create");
  if (plan[0].action !== "create") return;
  expect(plan[0].targetSlug).toBe("100-sample-issue");
  expect(plan[0].nextFrontmatter.type).toBe("bug");
  expect(plan[0].nextFrontmatter.tags).toContain("kind/issue");
});

test("planBacklogSync diffs sync-owned fields on existing file", () => {
  const local: LocalFile = {
    filePath: "100-sample-issue.md",
    slug: "100-sample-issue",
    frontmatter: {
      ...buildBaseFrontmatter(ghIssue),
      labels: ["P2"], // local has stale label set
    },
    body: "issue body",
  };
  const plan = planBacklogSync({ ghItems: [ghIssue], localFiles: [local], config: cfg });
  expect(plan).toHaveLength(1);
  expect(plan[0].action).toBe("update");
  if (plan[0].action !== "update") return;
  expect(plan[0].nextFrontmatter.labels).toEqual(["bug", "P2"]);
});

test("planBacklogSync preserves Specorator-owned fields on update", () => {
  const local: LocalFile = {
    filePath: "100-sample-issue.md",
    slug: "100-sample-issue",
    frontmatter: {
      ...buildBaseFrontmatter(ghIssue),
      feature_slug: "my-feature",
      stage: "implementation",
      roadmap_status: "in-progress",
    },
    body: "issue body",
  };
  const plan = planBacklogSync({ ghItems: [ghIssue], localFiles: [local], config: cfg });
  if (plan[0].action !== "update") throw new Error("expected update");
  expect(plan[0].nextFrontmatter.feature_slug).toBe("my-feature");
  expect(plan[0].nextFrontmatter.stage).toBe("implementation");
  expect(plan[0].nextFrontmatter.roadmap_status).toBe("in-progress");
});

test("planBacklogSync respects type_locked: true", () => {
  const local: LocalFile = {
    filePath: "100-sample-issue.md",
    slug: "100-sample-issue",
    frontmatter: {
      ...buildBaseFrontmatter(ghIssue),
      type: "prd",
      type_locked: true,
    },
    body: "issue body",
  };
  const plan = planBacklogSync({ ghItems: [ghIssue], localFiles: [local], config: cfg });
  if (plan[0].action !== "update") throw new Error("expected update");
  expect(plan[0].nextFrontmatter.type).toBe("prd");
});

test("planBacklogSync throws on duplicate backlog numbers in local files", () => {
  const local1: LocalFile = {
    filePath: "335-some-issue.md",
    slug: "335-some-issue",
    frontmatter: { ...buildBaseFrontmatter(ghIssue), number: 335 },
    body: "",
  };
  const local2: LocalFile = {
    filePath: "335-some-issue-duplicate.md",
    slug: "335-some-issue-duplicate",
    frontmatter: { ...buildBaseFrontmatter(ghIssue), number: 335 },
    body: "",
  };
  expect(() =>
    planBacklogSync({ ghItems: [], localFiles: [local1, local2], config: cfg }),
  ).toThrow(/Duplicate backlog number 335/);
});

test("planBacklogSync renames placeholder when hint slug carries raw filename prefix", () => {
  // Callers may forward lf.slug directly (e.g. "0000-sample-issue") without
  // stripping the number prefix first. planBacklogSync must normalise before
  // comparing so the hint still matches the title-derived slug.
  const placeholder: LocalFile = {
    filePath: "0000-sample-issue.md",
    slug: "0000-sample-issue",
    frontmatter: {
      ...buildBaseFrontmatter(ghIssue),
      number: null,
      feature_slug: null,
    },
    body: "",
  };
  const plan = planBacklogSync({
    ghItems: [ghIssue],
    localFiles: [placeholder],
    config: cfg,
    placeholderHints: [{ slug: "0000-sample-issue", featureSlug: null }],
  });
  expect(plan[0].action).toBe("rename");
  if (plan[0].action !== "rename") return;
  expect(plan[0].targetSlug).toBe("100-sample-issue");
});

test("planBacklogSync renames 0000-<slug>.md to <real>-<slug>.md on first match", () => {
  const placeholder: LocalFile = {
    filePath: "0000-sample-issue.md",
    slug: "0000-sample-issue",
    frontmatter: {
      ...buildBaseFrontmatter(ghIssue),
      number: null,
      feature_slug: "sample-feature",
    },
    body: "",
  };
  const ghWithFeatureSlugMatch: GhItem = { ...ghIssue, title: "Sample issue" };
  const plan = planBacklogSync({
    ghItems: [ghWithFeatureSlugMatch],
    localFiles: [placeholder],
    config: cfg,
    placeholderHints: [{ slug: "sample-issue", featureSlug: "sample-feature" }],
  });
  expect(plan[0].action).toBe("rename");
  if (plan[0].action !== "rename") return;
  expect(plan[0].targetSlug).toBe("100-sample-issue");
  expect(plan[0].nextFrontmatter.number).toBe(100);
});

test("planBacklogSync preserves archived events_count when GhItem.events_count is 0 (not-fetched sentinel)", () => {
  const local: LocalFile = {
    filePath: "100-sample-issue.md",
    slug: "100-sample-issue",
    frontmatter: {
      ...buildBaseFrontmatter(ghIssue),
      events_count: 42,
    },
    body: "issue body",
  };
  // ghIssue.events_count is 0 (not fetched by this sync run; 0 is the sentinel)
  const plan = planBacklogSync({ ghItems: [ghIssue], localFiles: [local], config: cfg });
  if (plan[0].action !== "noop" && plan[0].action !== "update") throw new Error("expected noop or update");
  if (plan[0].action === "update") {
    expect(plan[0].nextFrontmatter.events_count).toBe(42);
  }
});

test("planBacklogSync preserves archived comments_count when GhItem.comments_count is null", () => {
  const local: LocalFile = {
    filePath: "100-sample-issue.md",
    slug: "100-sample-issue",
    frontmatter: {
      ...buildBaseFrontmatter(ghIssue),
      comments_count: 7,
    },
    body: "issue body",
  };
  // ghIssue.comments_count is null (not fetched by this run)
  const plan = planBacklogSync({ ghItems: [ghIssue], localFiles: [local], config: cfg });
  if (plan[0].action !== "noop" && plan[0].action !== "update") throw new Error("expected noop or update");
  if (plan[0].action === "update") {
    expect(plan[0].nextFrontmatter.comments_count).toBe(7);
  }
});
