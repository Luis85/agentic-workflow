import { readFileSync } from "node:fs";
import { dirname, resolve, isAbsolute } from "node:path";

export interface Target {
  id: string;
  label: string;
  paths: string[];
}

export interface RawConfig {
  rules: string;
  flagSchema: string;
  actionGlossary?: string;
  promptsDir: string;
  extractionsDir: string;
  reportsDir: string;
  openBrowser: boolean;
  targets: Target[];
}

export interface ResolvedConfig extends RawConfig {
  configFile: string;
  configDir: string;
  rulesPath: string;
  flagSchemaPath: string;
  actionGlossaryPath?: string;
  promptsDirPath: string;
  extractionsDirPath: string;
  reportsDirPath: string;
  targets: Target[];
}

export function loadConfig(configPath: string): ResolvedConfig {
  const abs = resolve(configPath);
  let raw: unknown;
  try {
    raw = JSON.parse(readFileSync(abs, "utf8"));
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    throw new Error(`Could not read or parse config file ${abs}: ${msg}`);
  }
  const config = validate(raw, abs);
  const configDir = dirname(abs);
  const r = (p: string): string => (isAbsolute(p) ? p : resolve(configDir, p));
  return {
    ...config,
    configFile: abs,
    configDir,
    rulesPath: r(config.rules),
    flagSchemaPath: r(config.flagSchema),
    actionGlossaryPath: config.actionGlossary ? r(config.actionGlossary) : undefined,
    promptsDirPath: r(config.promptsDir),
    extractionsDirPath: r(config.extractionsDir),
    reportsDirPath: r(config.reportsDir),
  };
}

export function findTarget(config: ResolvedConfig, id: string): Target {
  const t = config.targets.find((x) => x.id === id);
  if (!t) {
    const known = config.targets.map((x) => x.id).join(", ") || "(none)";
    throw new Error(`Target '${id}' not found in config. Known targets: ${known}`);
  }
  return t;
}

function validate(raw: unknown, file: string): RawConfig {
  if (!raw || typeof raw !== "object") {
    throw new Error(`Config ${file} must be a JSON object`);
  }
  const r = raw as Record<string, unknown>;
  for (const field of [
    "rules",
    "flagSchema",
    "promptsDir",
    "extractionsDir",
    "reportsDir",
  ] as const) {
    if (typeof r[field] !== "string" || (r[field] as string).length === 0) {
      throw new Error(`Config ${file} missing required string '${field}'`);
    }
  }
  if (typeof r.openBrowser !== "boolean") {
    throw new Error(`Config ${file} missing required boolean 'openBrowser'`);
  }
  if (!Array.isArray(r.targets)) {
    throw new Error(`Config ${file} missing required array 'targets'`);
  }
  const seen = new Set<string>();
  const targets: Target[] = (r.targets as unknown[]).map((t, i) => {
    if (!t || typeof t !== "object") {
      throw new Error(`Config ${file} target #${i} is not an object`);
    }
    const tr = t as Record<string, unknown>;
    if (typeof tr.id !== "string" || tr.id.length === 0) {
      throw new Error(`Config ${file} target #${i} missing string 'id'`);
    }
    // Target id is interpolated into file paths (prompts/<id>.md,
    // extractions/<id>.json, reports/<id>.html). Restrict it to a safe
    // filename slug so traversal segments or path separators can't
    // escape the workspace.
    if (!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(tr.id)) {
      throw new Error(
        `Config ${file} target id '${tr.id}' must match /^[A-Za-z0-9][A-Za-z0-9_-]*$/ ` +
          `(safe filename slug: letters, digits, hyphen, underscore; first char alphanumeric)`,
      );
    }
    // Compare lowercased ids: target ids are interpolated into filenames
    // (<id>.md, <id>.json, <id>.html), and default macOS / Windows
    // filesystems are case-insensitive, so 'Alpha' and 'alpha' would
    // collide on disk without a config error.
    const idKey = tr.id.toLowerCase();
    if (seen.has(idKey)) {
      throw new Error(
        `Config ${file} has duplicate target id '${tr.id}' (case-insensitive collision)`,
      );
    }
    seen.add(idKey);
    if (typeof tr.label !== "string" || tr.label.length === 0) {
      throw new Error(`Config ${file} target '${tr.id}' missing string 'label'`);
    }
    if (!Array.isArray(tr.paths) || tr.paths.length === 0) {
      throw new Error(`Config ${file} target '${tr.id}' missing non-empty 'paths' array`);
    }
    const paths = (tr.paths as unknown[]).map((p, j) => {
      if (typeof p !== "string" || p.length === 0) {
        throw new Error(`Config ${file} target '${tr.id}' path #${j} is not a string`);
      }
      return p;
    });
    return { id: tr.id, label: tr.label, paths };
  });

  let actionGlossary: string | undefined;
  if (r.actionGlossary !== undefined) {
    if (typeof r.actionGlossary !== "string" || (r.actionGlossary as string).length === 0) {
      throw new Error(
        `Config ${file} field 'actionGlossary' must be a non-empty string when present`,
      );
    }
    actionGlossary = r.actionGlossary as string;
  }

  return {
    rules: r.rules as string,
    flagSchema: r.flagSchema as string,
    actionGlossary,
    promptsDir: r.promptsDir as string,
    extractionsDir: r.extractionsDir as string,
    reportsDir: r.reportsDir as string,
    openBrowser: r.openBrowser,
    targets,
  };
}
