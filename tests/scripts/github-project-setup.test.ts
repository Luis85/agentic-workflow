import { test, expect } from "vitest";
import { buildGitHubProjectSetupPlan, renderGitHubProjectSetupPlan } from "../../scripts/lib/github-project-setup.js";

test("generic product setup plan includes product and P3 baselines", () => {
  const plan = buildGitHubProjectSetupPlan({
    projectName: "Example Product",
    profile: "generic-product",
    includeP3: true,
  });

  expect(plan.milestones.some((milestone) => milestone.title === "v1 repo setup")).toBe(true);
  expect(plan.milestones.some((milestone) => milestone.title === "v1 product setup")).toBe(true);
  expect(plan.milestones.some((milestone) => milestone.title === "P3 project initiation")).toBe(true);
  expect(plan.milestones.some((milestone) => milestone.title === "v1 plugin shell")).toBe(false);
  expect(plan.labels.some((label) => label.name === "traceability")).toBe(true);
  expect(plan.issues.some((issue) => issue.title.startsWith("P3 A01:"))).toBe(true);
  expect(plan.issues.some((issue) => issue.title === "Create PRODUCT_VISION.md")).toBe(true);
});

test("obsidian plugin setup plan adds plugin-shell work", () => {
  const plan = buildGitHubProjectSetupPlan({
    projectName: "Specorator",
    profile: "obsidian-plugin",
    includeP3: true,
  });

  expect(plan.milestones.some((milestone) => milestone.title === "v1 plugin shell")).toBe(true);
  expect(plan.labels.some((label) => label.name === "plugin-shell")).toBe(true);
  expect(plan.issues.some((issue) => issue.milestone === "v1 plugin shell")).toBe(true);
  expect(plan.issues.some((issue) => issue.body.includes("Specorator"))).toBe(true);
});

test("setup plan can omit P3 initiation", () => {
  const plan = buildGitHubProjectSetupPlan({
    projectName: "Example Product",
    profile: "generic-product",
    includeP3: false,
  });

  expect(plan.milestones.some((milestone) => milestone.title === "P3 project initiation")).toBe(false);
  expect(plan.labels.some((label) => label.name === "p3-express")).toBe(false);
  expect(plan.issues.some((issue) => issue.title.startsWith("P3 A"))).toBe(false);
  expect(plan.labels.some((label) => label.name === "project-management")).toBe(true);
});

test("setup plan renderer includes labels, milestones, and issues", () => {
  const plan = buildGitHubProjectSetupPlan({
    projectName: "Example Product",
    profile: "generic-product",
    includeP3: true,
  });
  const text = renderGitHubProjectSetupPlan(plan);

  expect(text).toMatch(/## Labels/);
  expect(text).toMatch(/## Milestones/);
  expect(text).toMatch(/## Issues/);
  expect(text).toMatch(/PRODUCT_VISION/);
});

test("setup plan issues reference declared labels and milestones", () => {
  for (const plan of [
    buildGitHubProjectSetupPlan({ projectName: "Generic", profile: "generic-product", includeP3: false }),
    buildGitHubProjectSetupPlan({ projectName: "Plugin", profile: "obsidian-plugin", includeP3: true }),
  ]) {
    const labels = new Set(plan.labels.map((label) => label.name));
    const milestones = new Set(plan.milestones.map((milestone) => milestone.title));

    for (const issue of plan.issues) {
      expect(milestones.has(issue.milestone), `${issue.title} references missing milestone ${issue.milestone}`).toBe(true);
      for (const label of issue.labels) {
        expect(labels.has(label), `${issue.title} references missing label ${label}`).toBe(true);
      }
    }
  }
});

test("setup plan issue titles are unique within each milestone", () => {
  const plan = buildGitHubProjectSetupPlan({
    projectName: "Plugin",
    profile: "obsidian-plugin",
    includeP3: true,
  });
  const keys = new Set<string>();

  for (const issue of plan.issues) {
    const key = `${issue.milestone}\t${issue.title}`;
    expect(keys.has(key), `duplicate planned issue ${key}`).toBe(false);
    keys.add(key);
  }
});
