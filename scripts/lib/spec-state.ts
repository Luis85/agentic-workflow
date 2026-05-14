import { z } from "zod";
import {
  artifactSet,
  artifactStatuses,
  canonicalArtifacts,
  requiredWorkflowStateSections,
  stageArtifacts,
  workflowStages,
  workflowStatuses,
} from "./workflow-schema.js";
import { extractFrontmatter, parseSimpleYaml } from "./repo.js";

// Schema for workflow-state.md frontmatter fields validated by specStateDiagnosticsForText.
// The function API receives pre-read text (not a file path), so readArtifact does not apply;
// parseSimpleYaml + schema.parse is used instead.
const WorkflowStateFrontmatterSchema = z.object({
  feature: z.string().optional(),
  area: z.string().optional(),
  current_stage: z.string().optional(),
  status: z.string().optional(),
  last_updated: z.string().optional(),
  last_agent: z.string().optional(),
  artifacts: z.unknown().optional(),
});

export type SpecStateOptions = {
  artifactExists?: (artifact: string) => boolean;
};

/**
 * Validate one workflow-state.md document and return diagnostic strings.
 *
 * The function is pure: filesystem reads happen via the optional
 * `artifactExists` callback so callers (and tests) can inject behaviour without
 * touching disk. Diagnostic strings are prefixed with the supplied `rel` path
 * so that the shared diagnostic normaliser can split them into path-and-message
 * pairs in the existing CLI renderer.
 *
 * @param rel - Repository-relative POSIX path of the workflow-state file.
 * @param featureDir - Containing folder name; must equal the `feature` field.
 * @param text - Raw file contents including YAML frontmatter.
 * @param options - Override the artifact-existence probe used by tests.
 * @returns Diagnostic messages, one per failure.
 */
export function specStateDiagnosticsForText(
  rel: string,
  featureDir: string,
  text: string,
  options: SpecStateOptions = {},
): string[] {
  const artifactExists = options.artifactExists ?? (() => true);
  const errors: string[] = [];
  const frontmatter = extractFrontmatter(text);

  if (!frontmatter) {
    errors.push(`${rel} is missing YAML frontmatter`);
    return errors;
  }

  const rawData = parseSimpleYaml(frontmatter.raw);
  const parseResult = WorkflowStateFrontmatterSchema.safeParse(rawData);
  if (!parseResult.success) {
    errors.push(`${rel} frontmatter is invalid: ${parseResult.error.issues.map((i) => i.message).join("; ")}`);
    return errors;
  }
  const data = parseResult.data;
  validateRequiredFields(rel, data, errors);
  validateFeatureIdentity(rel, featureDir, data, errors);
  validateArtifactMap(rel, data, artifactExists, errors);
  validateStageProgress(rel, frontmatter.body, data, errors);
  validateRequiredSections(rel, frontmatter.body, errors);
  validateSkipsDocumentation(rel, frontmatter.body, data, errors);
  validateDoneClarifications(rel, frontmatter.body, data.status, errors);
  return errors;
}

/**
 * Emit a diagnostic for each example subdirectory missing a workflow-state.md file.
 *
 * The function is pure: directory traversal is the caller's responsibility.
 * Pass the repository-relative POSIX paths of the offending subdirectories and
 * receive one diagnostic per path naming the missing artifact.
 *
 * @param missingSubdirs - Repository-relative paths of example subdirectories that lack workflow-state.md.
 * @returns Diagnostic messages, one per missing path.
 */
export function examplesCoverageDiagnostics(missingSubdirs: string[]): string[] {
  return missingSubdirs.map((subdir) => `${subdir} missing workflow-state.md`);
}

/**
 * Emit a diagnostic for each example subdirectory that has a workflow-state.md
 * but is missing an EVIDENCE.md file.
 *
 * @param missingSubdirs - Repository-relative paths of example subdirectories that lack EVIDENCE.md.
 * @returns Diagnostic messages, one per missing path.
 */
export function examplesEvidenceDiagnostics(missingSubdirs: string[]): string[] {
  return missingSubdirs.map((subdir) => `${subdir} missing EVIDENCE.md`);
}

const EVIDENCE_REQUIRED_KEYS = ["date", "commit", "commands", "caveats"] as const;

/**
 * Validate the frontmatter of an EVIDENCE.md file against the golden-path contract schema.
 *
 * Required keys: date, commit, commands, caveats (docs/golden-path-contract.md §Evidence-note schema).
 * Uses regex key-presence checks to handle block-scalar values (|) that the simple YAML parser
 * does not fully reconstruct.
 *
 * @param rel - Repository-relative path of the EVIDENCE.md file, used as diagnostic prefix.
 * @param text - Raw file contents.
 * @returns Diagnostic messages, one per failure.
 */
export function evidenceFrontmatterDiagnostics(rel: string, text: string): string[] {
  const errors: string[] = [];
  const frontmatter = extractFrontmatter(text);
  if (!frontmatter) {
    errors.push(`${rel} is missing YAML frontmatter`);
    return errors;
  }
  for (const key of EVIDENCE_REQUIRED_KEYS) {
    if (!new RegExp(`^${key}:`, "m").test(frontmatter.raw)) {
      errors.push(`${rel} missing required key: ${key}`);
    }
  }

  const dateMatch = /^date:[ \t]+(\S+)/m.exec(frontmatter.raw);
  if (/^date:/m.test(frontmatter.raw) && (!dateMatch || !/^\d{4}-\d{2}-\d{2}$/.test(dateMatch[1]))) {
    errors.push(`${rel} date must use YYYY-MM-DD`);
  }

  const commitMatch = /^commit:[ \t]+(\S+)/m.exec(frontmatter.raw);
  if (/^commit:/m.test(frontmatter.raw) && (!commitMatch || !/^([0-9a-f]{40}|pending)$/.test(commitMatch[1]))) {
    errors.push(`${rel} commit must be a 40-char hex SHA or "pending"`);
  }

  for (const key of ["commands", "caveats"] as const) {
    if (new RegExp(`^${key}:`, "m").test(frontmatter.raw) && !evidenceFieldHasContent(frontmatter.raw, key)) {
      errors.push(`${rel} ${key} must not be empty`);
    }
  }

  return errors;
}

function evidenceFieldHasContent(raw: string, key: string): boolean {
  const blockMatch = new RegExp(`^${key}:[ \\t]*[|>]([1-9][-+]?|[-+][1-9]?)?(?:[ \\t]+#[^\\n]*)?$`, "m").exec(raw);
  if (blockMatch) {
    const indicator = blockMatch[1] ?? "";
    const digitMatch = /[1-9]/.exec(indicator);
    const minSpaces = digitMatch ? parseInt(digitMatch[0], 10) : 1;
    const after = raw.slice(blockMatch.index + blockMatch[0].length);
    const nextTopLevelKey = /\n[a-zA-Z]/.exec(after);
    const block = nextTopLevelKey ? after.slice(0, nextTopLevelKey.index) : after;
    return new RegExp(`\\n {${minSpaces},}\\S`).test(block);
  }
  const inlineMatch = new RegExp(`^${key}:[ \\t]+(\\S.*)$`, "m").exec(raw);
  if (!inlineMatch) return false;
  const value = inlineMatch[1]
    .replace(/^#.*/, "")        // strip YAML null-with-comment: `key: # comment`
    .replace(/[ \t]+#.*$/, "")  // strip trailing inline comment: `key: value # comment`
    .trimEnd();
  return value !== "" && value !== '""' && value !== "''";
}

/**
 * Extract artifact-status pairs from the Stage progress Markdown table.
 *
 * @param body - Markdown body after the YAML frontmatter.
 * @returns Map keyed by artifact filename with the status string from column 3.
 */
export function parseStageProgressTable(body: string): Map<string, string> {
  const statuses = new Map<string, string>();
  for (const line of body.split(/\r?\n/)) {
    if (!line.startsWith("|")) continue;
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
    if (cells.length < 3 || cells[0] === "Stage" || /^-+$/.test(cells[0])) continue;

    const artifacts = [...cells[1].matchAll(/`([^`]+\.md)`/g)].map((match) => match[1]);
    for (const artifact of artifacts) statuses.set(artifact, cells[2]);
  }
  return statuses;
}

function validateRequiredFields(rel: string, data: Record<string, unknown>, errors: string[]): void {
  for (const key of ["feature", "area", "current_stage", "status", "last_updated", "last_agent", "artifacts"]) {
    if (data[key] === undefined || data[key] === "") errors.push(`${rel} missing frontmatter key: ${key}`);
  }

  if (data.area && !/^[A-Z][A-Z0-9]*$/.test(String(data.area))) {
    errors.push(`${rel} area must be an uppercase alphanumeric code`);
  }
  if (data.current_stage && !workflowStages.has(String(data.current_stage))) {
    errors.push(`${rel} has unsupported current_stage: ${data.current_stage}`);
  }
  if (data.status && !workflowStatuses.has(String(data.status))) {
    errors.push(`${rel} has unsupported status: ${data.status}`);
  }
  if (data.last_updated && !/^\d{4}-\d{2}-\d{2}$/.test(String(data.last_updated))) {
    errors.push(`${rel} last_updated must use YYYY-MM-DD`);
  }
}

function validateFeatureIdentity(
  rel: string,
  featureDir: string,
  data: Record<string, unknown>,
  errors: string[],
): void {
  if (data.feature && data.feature !== featureDir) {
    errors.push(`${rel} feature must match its folder name: ${featureDir}`);
  }
}

function validateArtifactMap(
  rel: string,
  data: Record<string, unknown>,
  artifactExists: (artifact: string) => boolean,
  errors: string[],
): void {
  if (!data.artifacts || typeof data.artifacts !== "object" || Array.isArray(data.artifacts)) {
    errors.push(`${rel} artifacts must be a YAML map`);
    return;
  }

  const artifacts = data.artifacts as Record<string, unknown>;
  for (const artifact of canonicalArtifacts) {
    if (artifacts[artifact] === undefined) errors.push(`${rel} artifacts missing ${artifact}`);
  }
  for (const artifact of Object.keys(artifacts)) {
    if (!artifactSet.has(artifact)) errors.push(`${rel} artifacts includes unknown artifact ${artifact}`);
  }

  for (const [artifact, status] of Object.entries(artifacts)) {
    if (!artifactStatuses.has(String(status))) {
      errors.push(`${rel} artifact ${artifact} has unsupported status: ${status}`);
      continue;
    }

    if ((status === "complete" || status === "in-progress") && !artifactExists(artifact)) {
      errors.push(`${rel} marks ${artifact} as ${status}, but ${artifact} does not exist`);
    }
  }

  if (artifacts["retrospective.md"] === "skipped") {
    errors.push(`${rel} must not skip retrospective.md`);
  }

  validateCurrentStageArtifact(rel, data.current_stage, data.status, artifacts, errors);
  validateDoneState(rel, data.status, artifacts, errors);
}

function validateCurrentStageArtifact(
  rel: string,
  currentStage: unknown,
  workflowStatus: unknown,
  artifacts: Record<string, unknown>,
  errors: string[],
): void {
  if (!workflowStages.has(String(currentStage)) || !workflowStatuses.has(String(workflowStatus))) return;

  const stageName = String(currentStage);
  const currentArtifacts = stageArtifacts.find(([stage]) => stage === stageName)?.[1] || [];
  if (workflowStatus === "active") {
    const hasOpenArtifact = currentArtifacts.some((artifact) =>
      ["pending", "in-progress"].includes(String(artifacts[artifact])),
    );
    if (!hasOpenArtifact) {
      errors.push(`${rel} status is active, but no ${currentStage} artifact is pending or in-progress`);
    }
  }

  if (workflowStatus === "blocked") {
    const hasBlockedArtifact = currentArtifacts.some((artifact) => artifacts[artifact] === "blocked");
    if (!hasBlockedArtifact) {
      errors.push(`${rel} status is blocked, but no ${currentStage} artifact is blocked`);
    }
  }
}

function validateDoneState(
  rel: string,
  workflowStatus: unknown,
  artifacts: Record<string, unknown>,
  errors: string[],
): void {
  if (workflowStatus !== "done") return;
  for (const artifact of canonicalArtifacts) {
    if (!isDoneArtifactStatus(artifact, artifacts[artifact])) {
      errors.push(`${rel} status is done, but ${artifact} is ${artifacts[artifact]}`);
    }
  }
}

function isDoneArtifactStatus(artifact: string, status: unknown): boolean {
  if (artifact === "retrospective.md") return status === "complete";
  return status === "complete" || status === "skipped";
}

function validateStageProgress(
  rel: string,
  body: string,
  data: Record<string, unknown>,
  errors: string[],
): void {
  const tableStatuses = parseStageProgressTable(body);
  if (tableStatuses.size === 0) {
    errors.push(`${rel} missing Stage progress artifact table`);
    return;
  }

  for (const [artifact, frontmatterStatus] of Object.entries(data.artifacts || {})) {
    const tableStatus = tableStatuses.get(artifact);
    if (!tableStatus) {
      errors.push(`${rel} Stage progress table missing ${artifact}`);
      continue;
    }
    if (String(frontmatterStatus) !== tableStatus) {
      errors.push(
        `${rel} Stage progress table has ${artifact} as ${tableStatus}, but frontmatter says ${frontmatterStatus}`,
      );
    }
  }
}

function validateRequiredSections(rel: string, body: string, errors: string[]): void {
  for (const heading of requiredWorkflowStateSections) {
    if (!new RegExp(`^##\\s+${escapeRegExp(heading)}\\s*$`, "m").test(body)) {
      errors.push(`${rel} missing section: ${heading}`);
    }
  }
}

function validateSkipsDocumentation(
  rel: string,
  body: string,
  data: Record<string, unknown>,
  errors: string[],
): void {
  const artifacts = data.artifacts;
  if (!artifacts || typeof artifacts !== "object" || Array.isArray(artifacts)) return;

  const skipsBody = extractSectionBody(body, "Skips");
  if (skipsBody === null) return;

  for (const [artifact, status] of Object.entries(artifacts as Record<string, unknown>)) {
    if (status !== "skipped") continue;
    if (!skipsBody.includes(artifact)) {
      errors.push(`${rel} marks ${artifact} as skipped, but Skips section does not document it`);
    }
  }
}

function validateDoneClarifications(
  rel: string,
  body: string,
  workflowStatus: unknown,
  errors: string[],
): void {
  if (workflowStatus !== "done") return;
  const clarificationsBody = extractSectionBody(body, "Open clarifications");
  if (clarificationsBody === null) return;

  const unresolvedCount = clarificationsBody
    .split(/\r?\n/)
    .filter((line) => /^-\s+\[\s\]\s+/.test(line.trim()))
    .length;
  if (unresolvedCount > 0) {
    errors.push(`${rel} status is done, but Open clarifications has ${unresolvedCount} unresolved item(s)`);
  }
}

function extractSectionBody(body: string, heading: string): string | null {
  const headingPattern = new RegExp(`^##\\s+${escapeRegExp(heading)}\\s*$`, "m");
  const match = headingPattern.exec(body);
  if (!match) return null;

  const start = match.index + match[0].length;
  const nextHeading = body.slice(start).search(/^##\s+/m);
  return nextHeading === -1 ? body.slice(start) : body.slice(start, start + nextHeading);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
