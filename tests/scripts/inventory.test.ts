import { test, expect } from "vitest";
import { normalizeStatus } from "../../scripts/lib/adr.js";
import { renderCommandInventory } from "../../scripts/lib/commands.js";
import { artifactStatuses, workflowStages, workflowStatuses } from "../../scripts/lib/workflow-schema.js";

test("normalizeStatus produces stable title case for ADR index rows", () => {
  expect(normalizeStatus("accepted")).toBe("Accepted");
  expect(normalizeStatus("SUPERSEDED by ADR-0002")).toBe("Superseded By Adr-0002");
});

test("renderCommandInventory includes fenced output when requested", () => {
  const inventory = renderCommandInventory({ fenced: true });
  expect(inventory.startsWith("```\n")).toBe(true);
  expect(inventory.endsWith("\n```")).toBe(true);
  expect(inventory).toMatch(/\/spec:idea/);
});

test("workflow schema exposes canonical lifecycle values", () => {
  expect(workflowStages.has("requirements")).toBe(true);
  expect(workflowStatuses.has("blocked")).toBe(true);
  expect(artifactStatuses.has("in-progress")).toBe(true);
});
