import { test, expect } from "vitest";
import { generateTags } from "../../scripts/lib/backlog-tags.js";

test("generateTags includes labels, kind, type, status", () => {
  expect(
    generateTags({
      labels: ["bug", "P2"],
      kind: "issue",
      type: "bug",
      roadmapStatus: "in-progress",
      milestone: null,
    }),
  ).toEqual([
    "bug",
    "P2",
    "kind/issue",
    "type/bug",
    "status/in-progress",
  ]);
});

test("generateTags appends milestone when non-null", () => {
  expect(
    generateTags({
      labels: ["enhancement"],
      kind: "issue",
      type: "issue",
      roadmapStatus: "planned",
      milestone: "v0.6.1",
    }),
  ).toEqual([
    "enhancement",
    "kind/issue",
    "type/issue",
    "status/planned",
    "milestone/v0.6.1",
  ]);
});

test("generateTags deduplicates without changing first-occurrence order", () => {
  expect(
    generateTags({
      labels: ["bug", "kind/issue", "bug"],
      kind: "issue",
      type: "bug",
      roadmapStatus: "planned",
      milestone: null,
    }),
  ).toEqual(["bug", "kind/issue", "type/bug", "status/planned"]);
});

test("generateTags handles pull-request kind and shipped status", () => {
  expect(
    generateTags({
      labels: [],
      kind: "pull-request",
      type: "pull-request",
      roadmapStatus: "shipped",
      milestone: null,
    }),
  ).toEqual(["kind/pull-request", "type/pull-request", "status/shipped"]);
});
