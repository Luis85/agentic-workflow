import { test, expect } from "vitest";
import { deriveSlug } from "../../scripts/lib/backlog-slug.js";

test("deriveSlug lowercases and kebab-cases", () => {
  expect(deriveSlug("Hello World")).toBe("hello-world");
  expect(deriveSlug("Already-Kebab Case")).toBe("already-kebab-case");
});

test("deriveSlug strips Obsidian-disallowed characters", () => {
  expect(deriveSlug('Foo: bar/baz?\\<x>"y"|z*')).toBe("foo-bar-baz-x-y-z");
});

test("deriveSlug collapses repeated hyphens and trims edges", () => {
  expect(deriveSlug("---foo---bar---")).toBe("foo-bar");
});

test("deriveSlug truncates to 60 chars without splitting a word", () => {
  const long = "this is a very long title that goes on and on and on and on and on and forever";
  const slug = deriveSlug(long);
  expect(slug.length).toBeLessThanOrEqual(60);
  expect(slug.endsWith("-")).toBe(false);
});

test("deriveSlug falls back to 'untitled' for empty results", () => {
  expect(deriveSlug("")).toBe("untitled");
  expect(deriveSlug("   ???   ")).toBe("untitled");
});

test("deriveSlug handles unicode by stripping non-ASCII alphanumerics", () => {
  expect(deriveSlug("café — résumé")).toBe("caf-r-sum");
});

test("deriveSlug preserves embedded numbers", () => {
  expect(deriveSlug("v0.6.1 — Issue-breakdown track close-out")).toBe(
    "v0-6-1-issue-breakdown-track-close-out",
  );
});
