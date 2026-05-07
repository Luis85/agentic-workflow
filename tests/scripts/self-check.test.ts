import { test, expect } from "vitest";
import { actionableMaturityGaps, collectSelfCheckReport, renderSelfCheckReport } from "../../scripts/lib/self-check.js";

test("self-check reports pass with deterministic gate, metrics, and learning signals", () => {
  const report = collectSelfCheckReport({
    feature: "quality-metrics-reporting",
    runner: () => ({
      status: 0,
      stdout: [
        "> agentic-workflow@0.2.0 verify:json",
        "> tsx scripts/verify-json.ts",
        JSON.stringify({
          check: "verify",
          status: "pass",
          results: [{ check: "check:example", status: "pass", errors: [], rerun: "npm run check:example" }],
        }),
      ].join("\n"),
      stderr: "",
    }),
  });

  expect(report.tools[0].status).toBe("pass");
  expect(report.metrics.scope).toBe("feature:quality-metrics-reporting");
  expect(report.learning.adrCount > 0).toBe(true);
  expect(report.summary).toMatch(/Deterministic gate: pass/);
});

test("self-check fails when verify json reports failures", () => {
  const report = collectSelfCheckReport({
    feature: "quality-metrics-reporting",
    runner: () => ({
      status: 1,
      stdout: JSON.stringify({
        check: "verify",
        status: "fail",
        results: [
          {
            check: "check:links",
            status: "fail",
            errors: [{ path: "docs/example.md", line: 7, code: "LINK_FILE", message: "missing file" }],
            rerun: "npm run check:links",
          },
        ],
      }),
      stderr: "",
    }),
  });

  expect(report.status).toBe("fail");
  expect(report.tools[0].diagnostics[0].rerun).toBe("npm run check:links");
  expect(renderSelfCheckReport(report)).toMatch(/docs\/example\.md:7 \[LINK_FILE\] missing file/);
});

test("self-check fails with a stable diagnostic when verify json is malformed", () => {
  const report = collectSelfCheckReport({
    feature: "quality-metrics-reporting",
    runner: () => ({
      status: 1,
      stdout: "not json",
      stderr: "boom",
    }),
  });

  expect(report.status).toBe("fail");
  expect(report.tools[0].diagnostics[0].code).toBe("SELF_VERIFY_JSON");
  expect(report.tools[0].diagnostics[0].rerun).toBe("npm run verify:json");
});

test("self-check recommendations ignore the healthy maturity placeholder", () => {
  expect(actionableMaturityGaps(["No maturity gaps detected for this level."])).toEqual([]);
  expect(actionableMaturityGaps(["No maturity gaps detected for this level.", "Add QA review evidence."])).toEqual([
    "Add QA review evidence.",
  ]);
});
