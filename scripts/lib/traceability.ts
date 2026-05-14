import { z } from "zod";
import { extractFrontmatter, parseSimpleYaml } from "./repo.js";
import {
  traceabilityIdDefinitionPattern,
  traceabilityIdPattern,
  traceabilityItemHeadingPattern,
  traceabilityTableItemPattern,
} from "./workflow-schema.js";

// Schema for workflow-state frontmatter fields used by traceability checks.
// The traceabilityDiagnosticsForFeature API receives pre-read text (not a file
// path), so readArtifact does not apply; parseSimpleYaml + schema.parse is used.
const TraceabilityStateFrontmatterSchema = z.object({
  feature: z.string().optional(),
  area: z.string().optional(),
});

// Schema for per-artifact frontmatter fields checked during traceability.
// z.unknown() prevents parse failure when fields have non-string YAML values
// (e.g. `feature: 42`); validateDocumentFrontmatter coerces to string before
// comparison so checks still run instead of being silently skipped.
const TraceabilityArtifactFrontmatterSchema = z.object({
  feature: z.unknown().optional(),
  id: z.unknown().optional(),
});

const fieldPattern = /^-\s+\*\*(Satisfies|Depends on|Links|Requirement):\*\*\s+(.+)$/gim;

/**
 * Allowed kinds per (section.kind, fieldName) pair for the `Satisfies`,
 * `Depends on`, and `Requirement` traceability fields. The validator uses these
 * sets to emit named, fix-it errors when an author references the wrong kind of
 * ID (e.g. a `TEST-*` ID in a task `Satisfies` field). `Links` is intentionally
 * absent — it is free-form and accepts any ID kind.
 */
const allowedKindsByField: Record<string, Record<string, readonly string[]>> = {
  SPEC: { Satisfies: ["REQ", "NFR"] },
  T: { Satisfies: ["REQ", "NFR", "SPEC"], "Depends on": ["T"] },
  TEST: { Requirement: ["REQ", "NFR"] },
};

/**
 * Human-readable hint for where a misplaced ID kind belongs. Surfaces in the
 * `BAD_<FIELD>_PREFIX` error messages so authors know how to fix the violation
 * without consulting the docs.
 */
const wrongKindHints: Record<string, string> = {
  TEST: "TEST-* IDs belong in test-plan.md / test-report.md headings or in the spec.md TEST table; reference them from prose, not from Satisfies/Depends on/Requirement",
  PRD: "PRD-* is a document-level ID; reference its per-item REQ-* / NFR-* IDs instead",
  SPECDOC: "SPECDOC-* is a document-level ID; reference its per-item SPEC-* IDs instead",
  TASKS: "TASKS-* is a document-level ID; reference its per-item T-* IDs instead",
  TESTPLAN: "TESTPLAN-* is a document-level ID; reference its per-item TEST-* IDs from prose instead",
  TESTREPORT: "TESTREPORT-* is a document-level ID; reference its per-item TEST-* IDs from prose instead",
};

export type ArtifactRecord = {
  rel: string;
  artifact: string;
  text: string;
};

export type ItemSection = {
  id: string;
  kind: string;
  body: string;
};

type DefinitionRecord = ArtifactRecord & {
  id: string;
  kind: string;
};

/**
 * Validate the traceability graph for one feature.
 *
 * The function is pure: callers walk the filesystem, build {@link ArtifactRecord}s
 * for each existing artifact, and pass everything in. The validator parses the
 * workflow-state YAML, builds the ID registry from frontmatter / headings /
 * tables, and reports broken references and area mismatches.
 *
 * @param stateRel - Repository-relative POSIX path to the workflow-state file.
 * @param stateText - Raw workflow-state contents including frontmatter.
 * @param artifactRecords - Records for each existing artifact in the feature.
 * @returns Diagnostic messages, one per failure.
 */
export function traceabilityDiagnosticsForFeature(
  stateRel: string,
  stateText: string,
  artifactRecords: ArtifactRecord[],
): string[] {
  const errors: string[] = [];
  const stateFrontmatter = extractFrontmatter(stateText);
  if (!stateFrontmatter) {
    errors.push(`${stateRel} is missing YAML frontmatter`);
    return errors;
  }

  const stateRaw = parseSimpleYaml(stateFrontmatter.raw);
  const stateParseResult = TraceabilityStateFrontmatterSchema.safeParse(stateRaw);
  if (!stateParseResult.success) {
    errors.push(`${stateRel} frontmatter is invalid: ${stateParseResult.error.issues.map((i) => i.message).join("; ")}`);
    return errors;
  }
  const state = stateParseResult.data;
  const area = String(state.area ?? "");
  if (!area) {
    errors.push(`${stateRel} missing frontmatter key: area`);
    return errors;
  }

  const registry = new Map<string, DefinitionRecord>();

  for (const record of artifactRecords) {
    validateDocumentFrontmatter(record, state, errors);
    collectDocumentDefinition(record, area, registry, errors);
    collectHeadingDefinitions(record, area, registry, errors);
    collectTableDefinitions(record, area, registry, errors);
    validateIdAreas(record, area, errors);
  }

  for (const record of artifactRecords) {
    validateTraceFields(record, registry, errors);
  }

  validateTestCoverage(artifactRecords, registry, errors);

  return errors;
}

/**
 * Split an artifact body into sections, one per traceability heading.
 *
 * @param record - Artifact record whose `text` contains traceability headings.
 * @returns Sections keyed by heading-defined ID.
 */
export function splitItemSections(record: ArtifactRecord): ItemSection[] {
  const matches = [...record.text.matchAll(traceabilityItemHeadingPattern)];
  const sections: ItemSection[] = [];
  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    const next = matches[index + 1];
    sections.push({
      id: match[2],
      kind: match[3],
      body: record.text.slice(match.index, next?.index ?? record.text.length),
    });
  }
  return sections;
}

/**
 * Extract every traceability ID from a free-form value.
 *
 * @param value - Markdown line content following a `**Field:**` label.
 * @returns Matched IDs in document order; may be empty.
 */
export function idsIn(value: string): string[] {
  return [...value.matchAll(traceabilityIdPattern)].map((match) => match[0]);
}

function validateDocumentFrontmatter(
  record: ArtifactRecord,
  state: z.infer<typeof TraceabilityStateFrontmatterSchema>,
  errors: string[],
): void {
  const frontmatter = extractFrontmatter(record.text);
  if (!frontmatter) return;

  const rawData = parseSimpleYaml(frontmatter.raw);
  const parseResult = TraceabilityArtifactFrontmatterSchema.safeParse(rawData);
  if (!parseResult.success) return;
  const data = parseResult.data;
  // Coerce non-string values to string so that malformed-but-truthy frontmatter
  // (e.g. `feature: 42`) still triggers a mismatch diagnostic rather than being
  // silently treated as absent.
  const feature = data.feature != null ? String(data.feature) : undefined;
  const id = data.id != null ? String(data.id) : undefined;
  if (feature && feature !== state.feature) {
    errors.push(`${record.rel} frontmatter feature must match workflow feature: ${state.feature}`);
  }
  if (id) {
    const areaMatch = id.match(/^[A-Z-]+-([A-Z][A-Z0-9]*)-\d{3}$/);
    if (areaMatch && areaMatch[1] !== state.area) {
      errors.push(`${record.rel} frontmatter id area ${areaMatch[1]} must match workflow area ${state.area}`);
    }
  }
}

function collectDocumentDefinition(
  record: ArtifactRecord,
  area: string,
  registry: Map<string, DefinitionRecord>,
  errors: string[],
): void {
  const frontmatter = extractFrontmatter(record.text);
  if (!frontmatter) return;

  const rawData = parseSimpleYaml(frontmatter.raw);
  const parseResult = TraceabilityArtifactFrontmatterSchema.safeParse(rawData);
  if (!parseResult.success) return;
  const data = parseResult.data;
  if (!data.id) return;

  const match = String(data.id).match(traceabilityIdDefinitionPattern);
  if (!match) return;

  const [, kind, idArea] = match;
  if (idArea !== area) return;
  addDefinition(registry, String(data.id), kind, record, errors);
}

function collectHeadingDefinitions(
  record: ArtifactRecord,
  area: string,
  registry: Map<string, DefinitionRecord>,
  errors: string[],
): void {
  for (const match of record.text.matchAll(traceabilityItemHeadingPattern)) {
    const [, , id, kind, idArea] = match;
    if (idArea !== area) {
      errors.push(`${record.rel} defines ${id}, but workflow area is ${area}`);
      continue;
    }

    addDefinition(registry, id, kind, record, errors);
  }
}

function collectTableDefinitions(
  record: ArtifactRecord,
  area: string,
  registry: Map<string, DefinitionRecord>,
  errors: string[],
): void {
  const tableKinds = definitionTableKinds(record.artifact);
  if (tableKinds.size === 0) return;

  for (const match of record.text.matchAll(traceabilityTableItemPattern)) {
    const [, id, kind, idArea] = match;
    if (!tableKinds.has(kind)) continue;
    if (idArea !== area) {
      errors.push(`${record.rel} defines ${id}, but workflow area is ${area}`);
      continue;
    }
    addDefinition(registry, id, kind, record, errors);
  }
}

function definitionTableKinds(artifact: string): Set<string> {
  if (artifact === "requirements.md") return new Set(["NFR"]);
  if (artifact === "spec.md") return new Set(["TEST"]);
  if (artifact === "test-plan.md" || artifact === "test-report.md") return new Set(["TEST"]);
  return new Set();
}

function addDefinition(
  registry: Map<string, DefinitionRecord>,
  id: string,
  kind: string,
  record: ArtifactRecord,
  errors: string[],
): void {
  const previous = registry.get(id);
  if (previous) {
    if (previous.rel !== record.rel) errors.push(`${record.rel} duplicates ${id}; first defined in ${previous.rel}`);
    return;
  }
  registry.set(id, { ...record, id, kind });
}

function validateIdAreas(record: ArtifactRecord, area: string, errors: string[]): void {
  for (const match of record.text.matchAll(traceabilityIdPattern)) {
    const [id, , idArea] = match;
    if (idArea !== area) errors.push(`${record.rel} references ${id}, but workflow area is ${area}`);
  }
}

function validateTraceFields(
  record: ArtifactRecord,
  registry: Map<string, DefinitionRecord>,
  errors: string[],
): void {
  const sections = splitItemSections(record);
  for (const section of sections) {
    validateSectionFields(record, section, registry, errors);
  }
}

function validateTestCoverage(
  records: ArtifactRecord[],
  registry: Map<string, DefinitionRecord>,
  errors: string[],
): void {
  const recordsByRel = new Map(records.map((record) => [record.rel, record]));

  for (const [id, definition] of registry) {
    if (definition.kind !== "TEST") continue;
    const source = recordsByRel.get(definition.rel);
    if (!source) continue;
    if (testIsCoveredInDefinitionSource(id, source)) continue;
    errors.push(`${definition.rel} ${id} has no covering REQ or NFR reference`);
  }
}

function testIsCoveredInDefinitionSource(id: string, source: ArtifactRecord): boolean {
  for (const section of splitItemSections(source)) {
    if (section.id === id && section.kind === "TEST" && mentionsReqOrNfr(section.body)) {
      return true;
    }
  }

  if (!definitionTableKinds(source.artifact).has("TEST")) return false;

  const rowPrefix = new RegExp(`^\\|\\s*${escapeRegExp(id)}\\s*\\|`);
  for (const line of source.text.split(/\r?\n/)) {
    if (rowPrefix.test(line) && mentionsReqOrNfr(line)) return true;
  }
  return false;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function mentionsReqOrNfr(text: string): boolean {
  return idsIn(text).some((id) => id.startsWith("REQ-") || id.startsWith("NFR-"));
}

function validateSectionFields(
  record: ArtifactRecord,
  section: ItemSection,
  registry: Map<string, DefinitionRecord>,
  errors: string[],
): void {
  const fields = [...section.body.matchAll(fieldPattern)];
  if (requiresSatisfies(section.kind) && !fields.some((field) => field[1] === "Satisfies")) {
    errors.push(`${record.rel} ${section.id} missing Satisfies field`);
  }

  for (const [, fieldName, value] of fields) {
    const ids = idsIn(value);
    if (ids.length === 0 && fieldName !== "Links") {
      errors.push(`${record.rel} ${section.id} ${fieldName} field has no traceability IDs`);
      continue;
    }

    for (const id of ids) {
      validateReference(record, section, fieldName, id, registry, errors);
    }
  }
}

function requiresSatisfies(kind: string): boolean {
  return kind === "REQ" || kind === "NFR" || kind === "SPEC" || kind === "T";
}

function validateReference(
  record: ArtifactRecord,
  section: ItemSection,
  fieldName: string,
  id: string,
  registry: Map<string, DefinitionRecord>,
  errors: string[],
): void {
  const allowedKinds = allowedKindsByField[section.kind]?.[fieldName];
  const tokenKind = extractKindFromId(id);

  if (allowedKinds && tokenKind && !allowedKinds.includes(tokenKind)) {
    errors.push(formatBadPrefixError(record, section, fieldName, id, tokenKind, allowedKinds));
    return;
  }

  const target = registry.get(id);
  if (!target) {
    errors.push(`${record.rel} ${section.id} ${fieldName} references unknown ${id}`);
    return;
  }
}

/**
 * Extract the prefix kind (e.g. `TEST`, `REQ`, `IMPL-LOG`) from a traceability
 * ID without re-running the registry lookup. Returns `undefined` when the
 * token does not match the canonical `<KIND>-<AREA>-<NNN>` shape, in which
 * case the caller falls through to the registry-based "references unknown"
 * path.
 */
function extractKindFromId(id: string): string | undefined {
  const match = id.match(traceabilityIdDefinitionPattern);
  return match?.[1];
}

/**
 * Build a `BAD_<FIELD>_PREFIX` error message naming the offending token, its
 * prefix, the accepted prefixes for this field, and a one-line remediation
 * hint when one is registered for the wrong kind. Authors can act on the
 * message without re-reading docs/traceability.md.
 */
function formatBadPrefixError(
  record: ArtifactRecord,
  section: ItemSection,
  fieldName: string,
  id: string,
  tokenKind: string,
  allowedKinds: readonly string[],
): string {
  const errorName = `BAD_${fieldName.replace(/\s+/g, "_").toUpperCase()}_PREFIX`;
  const allowedList = allowedKinds.map((kind) => `${kind}-*`).join(", ");
  const hint = wrongKindHints[tokenKind];
  const hintSuffix = hint ? `; ${hint}` : "";
  return `${record.rel} ${section.id} ${errorName}: ${fieldName} only accepts ${allowedList}, got ${id} (prefix ${tokenKind}-)${hintSuffix}`;
}
