import { test, expect } from "vitest";
import {
  checkResult,
  formatDiagnostic,
  formatGitHubAnnotation,
  normalizeDiagnostic,
  wantsJson,
} from "../../scripts/lib/diagnostics.js";

test("normalizeDiagnostic extracts file and line from legacy strings", () => {
  expect(normalizeDiagnostic("docs/example.md:42 missing heading")).toEqual({
    path: "docs/example.md",
    line: 42,
    message: "missing heading",
  });
});

test("checkResult produces serializable pass and fail results", () => {
  expect(checkResult("check:example", [])).toEqual({
    check: "check:example",
    status: "pass",
    errors: [],
  });

  expect(checkResult("check:example", [{ message: "broken", code: "E001" }])).toEqual({
    check: "check:example",
    status: "fail",
    errors: [{ message: "broken", code: "E001" }],
  });
});

test("formatDiagnostic preserves location and code when available", () => {
  expect(formatDiagnostic({
      path: "docs/example.md",
      line: 7,
      code: "LINK",
      message: "missing anchor",
    })).toBe("docs/example.md:7 [LINK] missing anchor");

  expect(formatDiagnostic({
      path: "docs/example.md",
      code: "FM_MISSING",
      message: "is missing YAML frontmatter",
    })).toBe("docs/example.md [FM_MISSING] is missing YAML frontmatter");
});

test("wantsJson detects explicit JSON output request", () => {
  expect(wantsJson(["node", "script.ts", "--json"])).toBe(true);
  expect(wantsJson(["node", "script.ts"])).toBe(false);
});

test("formatGitHubAnnotation escapes Actions command syntax", () => {
  expect(formatGitHubAnnotation({
      path: "docs/example:one,two.md",
      line: 7,
      code: "LINK_ANCHOR",
      message: "bad 100% link\nmissing anchor",
    })).toBe("::error file=docs/example%3Aone%2Ctwo.md,line=7,title=LINK_ANCHOR::bad 100%25 link%0Amissing anchor");
});
