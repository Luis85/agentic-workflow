import { test, expect } from "vitest";
import {
  migrateOldFrontmatter,
  detectOldShape,
} from "../../scripts/lib/backlog-migrate-core.js";

const archiveIssue = `---
record_type: issue
number: 183
title: "Old Title"
state: open
url: "https://github.com/Luis85/agentic-workflow/issues/183"
author: Luis85
labels: ["bug", "P2"]
assignees: []
milestone: v0.6.1
locked: false
created_at: "2026-05-02T10:27:01Z"
updated_at: "2026-05-08T09:51:45Z"
closed_at: null
comments_count: 2
events_count: 33
state_reason: null
---
`;

const archivePr = `---
record_type: pull_request
number: 2
title: "PR Title"
state: closed
url: "https://github.com/Luis85/agentic-workflow/pull/2"
author: Luis85
labels: []
assignees: []
milestone: null
locked: false
created_at: "2026-04-26T22:54:33Z"
updated_at: "2026-04-27T20:48:24Z"
closed_at: "2026-04-27T00:14:14Z"
comments_count: 0
events_count: 11
draft: false
merged: true
merged_at: "2026-04-27T00:14:14Z"
merge_commit_sha: 09ec8e23592f1c774f6a7613f2d7b0a634e14a55
base_ref: main
head_ref: feature
review_count: 11
review_comments_count: 30
commit_count: 1
changed_files: 21
additions: 1067
deletions: 39
---
`;

const roadmapIssue = `---
issue_number: 42
title: "Roadmap Issue"
feature_slug: my-feature
type: feature
roadmap_status: in-progress
stage: implementation
github_url: "https://github.com/Luis85/agentic-workflow/issues/42"
labels: ["enhancement"]
milestone: null
assignees: ["Luis85"]
created_at: "2026-05-01"
updated_at: "2026-05-02"
---
`;

test("detectOldShape recognises archive issue", () => {
  expect(detectOldShape(archiveIssue)).toBe("archive-issue");
});

test("detectOldShape recognises archive PR", () => {
  expect(detectOldShape(archivePr)).toBe("archive-pr");
});

test("detectOldShape recognises ADR-0031 roadmap mirror", () => {
  expect(detectOldShape(roadmapIssue)).toBe("roadmap-mirror");
});

test("migrateOldFrontmatter converts archive issue", () => {
  const out = migrateOldFrontmatter(archiveIssue);
  expect(out.kind).toBe("issue");
  expect(out.number).toBe(183);
  expect(out.title).toBe("Old Title");
  expect(out.aliases).toContain("Old Title");
  expect(out.labels).toEqual(["bug", "P2"]);
  expect(out.feature_slug).toBeNull();
  expect(out.tags).toContain("kind/issue");
});

test("migrateOldFrontmatter converts roadmap mirror with feature_slug", () => {
  const out = migrateOldFrontmatter(roadmapIssue);
  expect(out.kind).toBe("issue");
  expect(out.number).toBe(42);
  expect(out.feature_slug).toBe("my-feature");
  expect(out.stage).toBe("implementation");
  expect(out.roadmap_status).toBe("in-progress");
  expect(out.url).toBe("https://github.com/Luis85/agentic-workflow/issues/42");
});

test("migrateOldFrontmatter converts archive PR fields", () => {
  const out = migrateOldFrontmatter(archivePr);
  expect(out.kind).toBe("pull-request");
  expect(out.merged).toBe(true);
  expect(out.merged_at).toBe("2026-04-27T00:14:14Z");
  expect(out.base_ref).toBe("main");
  expect(out.head_ref).toBe("feature");
});
