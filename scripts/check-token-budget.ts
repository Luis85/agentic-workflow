import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { readArtifactOrNull } from "./lib/artifact-reader.js";
import { failIfErrors, repoRoot, walkFiles } from "./lib/repo.js";

const SkillFrontmatterSchema = z.object({
  // description may be a block-scalar (parsed as object by parseSimpleYaml) or inline string
  description: z.unknown().optional(),
});

const ALWAYS_LOADED_FILES = [
  "CLAUDE.md",
  "AGENTS.md",
  "memory/constitution.md",
  ".claude/memory/MEMORY.md",
];

const ALWAYS_LOADED_CAP = 25600;
const SKILL_BODY_CAP = 14336;
const SKILL_DESCRIPTION_CAP = 700;

const errors: string[] = [];

let combined = 0;
for (const rel of ALWAYS_LOADED_FILES) {
  const absolute = path.join(repoRoot, rel);
  if (!fs.existsSync(absolute)) {
    errors.push(`${rel} missing — required by always-loaded chain`);
    continue;
  }
  combined += fs.statSync(absolute).size;
}
if (combined > ALWAYS_LOADED_CAP) {
  errors.push(
    `always-loaded chain (${ALWAYS_LOADED_FILES.join(" + ")}) = ${combined} bytes; cap ${ALWAYS_LOADED_CAP}`,
  );
}

for (const skillFile of walkFiles(".claude/skills", (file) => path.basename(file) === "SKILL.md")) {
  const rel = path.relative(repoRoot, skillFile).split(path.sep).join("/");
  const size = fs.statSync(skillFile).size;
  if (size > SKILL_BODY_CAP) {
    errors.push(`${rel} = ${size} bytes; per-skill cap ${SKILL_BODY_CAP}`);
  }

  let parsed = null;
  try {
    parsed = readArtifactOrNull(skillFile, SkillFrontmatterSchema);
  } catch {
    /* malformed frontmatter — skip this skill file */
  }
  if (!parsed) continue;
  const description = typeof parsed.data.description === "string" ? parsed.data.description.trim() : "";
  if (description.length === 0) continue;
  if (description.length > SKILL_DESCRIPTION_CAP) {
    errors.push(`${rel} description = ${description.length} chars; cap ${SKILL_DESCRIPTION_CAP}`);
  }
}

failIfErrors(errors, "check:token-budget");
