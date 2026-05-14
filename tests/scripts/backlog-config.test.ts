import { test, expect } from "vitest";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import { loadBacklogConfig } from "../../scripts/lib/backlog-config.js";

function withTempConfig(yaml: string, fn: (filePath: string) => void): void {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "backlog-config-"));
  const filePath = path.join(dir, "backlog-config.yml");
  fs.writeFileSync(filePath, yaml, "utf8");
  try {
    fn(filePath);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test("loadBacklogConfig parses type_priority and label_aliases", () => {
  withTempConfig(
    [
      "type_priority:",
      "  - bug",
      "  - task",
      "label_aliases:",
      "  bug: [bug, defect]",
      "  task: [task, chore]",
      "",
    ].join("\n"),
    (filePath) => {
      const cfg = loadBacklogConfig(filePath);
      expect(cfg.typePriority).toEqual(["bug", "task"]);
      expect(cfg.labelAliases.get("bug")).toEqual(["bug", "defect"]);
      expect(cfg.labelAliases.get("task")).toEqual(["task", "chore"]);
    },
  );
});

test("loadBacklogConfig rejects unknown type in type_priority", () => {
  withTempConfig(
    "type_priority:\n  - bug\n  - garbage\nlabel_aliases:\n  bug: [bug]\n",
    (filePath) => {
      expect(() => loadBacklogConfig(filePath)).toThrowError(/garbage/);
    },
  );
});

test("loadBacklogConfig rejects type_priority entry missing from label_aliases", () => {
  withTempConfig(
    "type_priority:\n  - bug\n  - task\nlabel_aliases:\n  bug: [bug]\n",
    (filePath) => {
      expect(() => loadBacklogConfig(filePath)).toThrowError(/task/);
    },
  );
});
