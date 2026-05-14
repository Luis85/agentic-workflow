import { z } from "zod";
import type { Diagnostic } from "./diagnostics.js";
import { readArtifactOrNull } from "./artifact-reader.js";
import { extractFrontmatter, relativeToRoot, readText } from "./repo.js";

// Passthrough schema — obsidian validation operates on raw YAML content
// (property names, values) rather than typed fields. readArtifact provides
// frontmatterRaw so the existing obsidianDiagnosticsForFrontmatter logic is unchanged.
const ObsidianFrontmatterSchema = z.object({}).passthrough();

export type ObsidianFixResult = {
  text: string;
  changed: boolean;
};

export type ObsidianDiagnosticCode =
  | "OBS_FRONTMATTER_CLOSE"
  | "OBS_FRONTMATTER_JSON"
  | "OBS_FRONTMATTER_TAB"
  | "OBS_PROPERTY_SYNTAX"
  | "OBS_PROPERTY_NAME"
  | "OBS_PROPERTY_DUPLICATE"
  | "OBS_PROPERTY_INDENT"
  | "OBS_PROPERTY_LINK_QUOTE";

const propertyNamePattern = /^[A-Za-z0-9_-]+$/;

/**
 * Validate Markdown frontmatter against this repository's Obsidian compatibility rules.
 *
 * The check is intentionally conservative: files without frontmatter are valid,
 * but frontmatter that exists must be top-of-file YAML, use unique readable
 * property names, avoid JSON-only syntax, and quote Obsidian wikilinks in scalar
 * values so the Properties UI can round-trip them predictably.
 *
 * @param {string} filePath - Absolute Markdown file path to validate.
 * @returns {Diagnostic[]} Obsidian compatibility diagnostics for the file.
 */
export function obsidianDiagnosticsForFile(filePath: string): Diagnostic[] {
  const rel = relativeToRoot(filePath);
  const text = readText(filePath);
  const normalized = text.replace(/\r\n/g, "\n");

  if (normalized.startsWith("---\n") && !extractFrontmatter(text)) {
    return [obsidianDiagnostic("OBS_FRONTMATTER_CLOSE", rel, 1, "frontmatter must close with a standalone --- line")];
  }

  const artifact = readArtifactOrNull(filePath, ObsidianFrontmatterSchema);
  if (!artifact || artifact.frontmatterRaw === "") return [];

  return obsidianDiagnosticsForFrontmatter(rel, artifact.frontmatterRaw);
}

/**
 * Validate a raw frontmatter block against Obsidian compatibility rules.
 *
 * @param {string} filePath - Repository-relative Markdown file path for diagnostics.
 * @param {string} raw - Raw frontmatter without delimiter lines.
 * @returns {Diagnostic[]} Obsidian compatibility diagnostics for the block.
 */
export function obsidianDiagnosticsForFrontmatter(filePath: string, raw: string): Diagnostic[] {
  const errors: Diagnostic[] = [];
  const seen = new Map<string, number>();
  const lines = raw.split("\n");

  if (/^\s*[\[{]/.test(raw)) {
    errors.push(
      obsidianDiagnostic(
        "OBS_FRONTMATTER_JSON",
        filePath,
        2,
        "frontmatter must use readable YAML properties, not JSON-style metadata",
      ),
    );
    return errors;
  }

  lines.forEach((line, index) => {
    const lineNumber = index + 2;
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;

    if (line.includes("\t")) {
      errors.push(obsidianDiagnostic("OBS_FRONTMATTER_TAB", filePath, lineNumber, "frontmatter must use spaces, not tabs"));
    }

    if (line.startsWith("  ")) {
      validateListItemWikilink(errors, filePath, lineNumber, line.trim());
      return;
    }

    if (/^\s/.test(line)) {
      errors.push(
        obsidianDiagnostic(
          "OBS_PROPERTY_INDENT",
          filePath,
          lineNumber,
          "top-level Obsidian properties must not be indented",
        ),
      );
      return;
    }

    const match = line.match(/^([^:#]+):(.*)$/);
    if (!match) {
      errors.push(
        obsidianDiagnostic(
          "OBS_PROPERTY_SYNTAX",
          filePath,
          lineNumber,
          "property lines must use `name: value` or `name:` YAML syntax",
        ),
      );
      return;
    }

    const [, rawName, rawValue] = match;
    const name = rawName.trim();
    if (name !== rawName || !propertyNamePattern.test(name)) {
      errors.push(
        obsidianDiagnostic(
          "OBS_PROPERTY_NAME",
          filePath,
          lineNumber,
          "property names must use only letters, numbers, underscores, or hyphens",
        ),
      );
    }

    const previousLine = seen.get(name);
    if (previousLine !== undefined) {
      errors.push(
        obsidianDiagnostic(
          "OBS_PROPERTY_DUPLICATE",
          filePath,
          lineNumber,
          `property ${name} duplicates the property on line ${previousLine}`,
        ),
      );
    } else {
      seen.set(name, lineNumber);
    }

    if (rawValue !== "" && !rawValue.startsWith(" ")) {
      errors.push(
        obsidianDiagnostic(
          "OBS_PROPERTY_SYNTAX",
          filePath,
          lineNumber,
          "property names must be followed by a colon and a space",
        ),
      );
    }

    validateScalarWikilink(errors, filePath, lineNumber, rawValue.trim());
  });

  return errors;
}

/**
 * Apply safe, mechanical Obsidian frontmatter repairs to a Markdown document.
 *
 * The fixer only rewrites documents with a valid frontmatter block. It quotes
 * scalar wikilinks such as `related: [[Some Note]]` while preserving inline YAML
 * comments. Structural problems, duplicate properties, tabs, and JSON-style
 * metadata remain check failures because they need human review.
 *
 * @param {string} text - Complete Markdown document contents.
 * @returns {ObsidianFixResult} Fixed text and whether it changed.
 */
export function fixObsidianFrontmatter(text: string): ObsidianFixResult {
  const match = text.match(/^---(\r?\n)([\s\S]*?)(\r?\n)---(\r?\n)/);
  if (!match) return { text, changed: false };

  const [, eol, raw, closingEol, afterCloseEol] = match;
  const normalizedRaw = raw.replace(/\r\n/g, "\n");
  const fixedRaw = fixObsidianFrontmatterBlock(normalizedRaw);
  if (fixedRaw === normalizedRaw) return { text, changed: false };

  return {
    text: `---${eol}${fixedRaw.replace(/\n/g, eol)}${closingEol}---${afterCloseEol}${text.slice(match[0].length)}`,
    changed: true,
  };
}

/**
 * Apply safe, mechanical Obsidian repairs to raw YAML frontmatter.
 *
 * @param {string} raw - Raw frontmatter without delimiter lines.
 * @returns {string} Repaired raw frontmatter.
 */
export function fixObsidianFrontmatterBlock(raw: string): string {
  if (/^\s*[\[{]/.test(raw)) return raw;

  return raw
    .split("\n")
    .map((line) => fixScalarWikilinkLine(line))
    .join("\n");
}

function validateScalarWikilink(errors: Diagnostic[], filePath: string, lineNumber: number, value: string): void {
  if (!value.includes("[[")) return;
  if (value.startsWith("\"") || value.startsWith("'")) return;
  if (!value.startsWith("[[") && (value.startsWith("[") || value.startsWith("{"))) {
    if (hasBareWikilink(value)) {
      errors.push(
        obsidianDiagnostic(
          "OBS_PROPERTY_LINK_QUOTE",
          filePath,
          lineNumber,
          "internal links in list property values must be quoted for Obsidian Properties",
        ),
      );
    }
    return;
  }

  errors.push(
    obsidianDiagnostic(
      "OBS_PROPERTY_LINK_QUOTE",
      filePath,
      lineNumber,
      "internal links in property values must be quoted for Obsidian Properties",
    ),
  );
}

function validateListItemWikilink(errors: Diagnostic[], filePath: string, lineNumber: number, trimmedLine: string): void {
  const match = trimmedLine.match(/^-\s+(.+)$/);
  if (!match) return;
  const { value } = splitInlineComment(match[1]);
  const trimmedValue = value.trim();
  if (!trimmedValue.includes("[[") || !hasBareWikilink(trimmedValue)) return;

  errors.push(
    obsidianDiagnostic(
      "OBS_PROPERTY_LINK_QUOTE",
      filePath,
      lineNumber,
      "internal links in list property values must be quoted for Obsidian Properties",
    ),
  );
}

function fixScalarWikilinkLine(line: string): string {
  if (line.startsWith(" ") || line.startsWith("\t")) return fixListItemWikilinkLine(line);

  const match = line.match(/^([^:#]+):(\s+)(.*)$/);
  if (!match) return line;

  const [, rawName, separator, rawValue] = match;
  if (rawName.trim() !== rawName || !propertyNamePattern.test(rawName)) return line;

  const { value, comment } = splitInlineComment(rawValue);
  const trimmedValue = value.trim();
  if (trimmedValue.startsWith("[") || trimmedValue.startsWith("{")) {
    const fixedValue = quoteBareWikilinks(value);
    return fixedValue === value ? line : `${rawName}:${separator}${fixedValue}${comment}`;
  }
  if (!trimmedValue.startsWith("[[") || trimmedValue.startsWith("\"") || trimmedValue.startsWith("'")) return line;

  const leading = value.match(/^\s*/)?.[0] || "";
  const trailing = value.match(/\s*$/)?.[0] || "";
  return `${rawName}:${separator}${leading}${JSON.stringify(trimmedValue)}${trailing}${comment}`;
}

function fixListItemWikilinkLine(line: string): string {
  const match = line.match(/^(\s*-\s+)(.*)$/);
  if (!match) return line;

  const [, marker, rawValue] = match;
  const { value, comment } = splitInlineComment(rawValue);
  const fixedValue = quoteBareWikilinks(value);
  return fixedValue === value ? line : `${marker}${fixedValue}${comment}`;
}

function splitInlineComment(value: string): { value: string; comment: string } {
  let quote: string | null = null;
  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    const previous = value[index - 1];
    if ((char === "\"" || char === "'") && previous !== "\\") {
      quote = quote === char ? null : quote || char;
      continue;
    }
    if (char === "#" && !quote && index > 0 && /\s/.test(previous)) {
      let commentStart = index;
      while (commentStart > 0 && /\s/.test(value[commentStart - 1])) commentStart -= 1;
      return {
        value: value.slice(0, commentStart),
        comment: value.slice(commentStart),
      };
    }
  }
  return { value, comment: "" };
}

function hasBareWikilink(value: string): boolean {
  let quote: string | null = null;
  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    const previous = value[index - 1];
    if (isYamlQuoteBoundary(value, index) && previous !== "\\") {
      quote = quote === char ? null : quote || char;
      continue;
    }
    if (!quote && value.startsWith("[[", index)) return true;
  }
  return false;
}

function quoteBareWikilinks(value: string): string {
  let result = "";
  let quote: string | null = null;

  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    const previous = value[index - 1];
    if (isYamlQuoteBoundary(value, index) && previous !== "\\") {
      quote = quote === char ? null : quote || char;
      result += char;
      continue;
    }

    if (!quote && value.startsWith("[[", index)) {
      const end = value.indexOf("]]", index + 2);
      if (end !== -1) {
        const link = value.slice(index, end + 2);
        result += JSON.stringify(link);
        index = end + 1;
        continue;
      }
    }

    result += char;
  }

  return result;
}

function isYamlQuoteBoundary(value: string, index: number): boolean {
  const char = value[index];
  if (char === "\"") return true;
  if (char !== "'") return false;

  const previous = value[index - 1];
  const next = value[index + 1];
  return !isWordChar(previous) || !isWordChar(next);
}

function isWordChar(char: string | undefined): boolean {
  return char !== undefined && /[A-Za-z0-9_]/.test(char);
}

function obsidianDiagnostic(code: ObsidianDiagnosticCode, filePath: string, line: number, message: string): Diagnostic {
  return {
    code,
    path: filePath,
    line,
    message,
  };
}
