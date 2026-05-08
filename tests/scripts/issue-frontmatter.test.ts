import { test, expect } from "vitest";
import {
  isMissingGitHubIssueError,
  serializeIssueFrontmatterValue,
} from "../../scripts/lib/issue-frontmatter.js";

test("issue frontmatter serializer escapes quoted array items", () => {
  expect(serializeIssueFrontmatterValue(['plain', 'has "quote"', 'has \\ slash'])).toBe('["plain", "has \\"quote\\"", "has \\\\ slash"]');
});

test("issue frontmatter serializer quotes scalar strings only when needed", () => {
  expect(serializeIssueFrontmatterValue("plain")).toBe("plain");
  expect(serializeIssueFrontmatterValue("has: colon")).toBe('"has: colon"');
  expect(serializeIssueFrontmatterValue('has "quote"')).toBe('"has \\"quote\\""');
});

test("GitHub issue missing error detection excludes transport failures", () => {
  expect(isMissingGitHubIssueError("no issues match your search")).toBe(true);
  expect(isMissingGitHubIssueError(
      "GraphQL: Could not resolve to an issue or pull request with the number of 999999999. (repository.issue)",
    )).toBe(true);
  expect(isMissingGitHubIssueError("HTTP 404: Not Found")).toBe(false);
  expect(isMissingGitHubIssueError("repository not found")).toBe(false);
  expect(isMissingGitHubIssueError("could not resolve host: github.com")).toBe(false);
  expect(isMissingGitHubIssueError("GraphQL: Could not resolve to a Repository")).toBe(false);
});
