import fs from "node:fs";

/**
 * Read a UTF-8 text file.
 *
 * @param {string} filePath - File path to read.
 * @returns {string} File contents.
 */
export function readText(filePath: string): string {
  return fs.readFileSync(filePath, "utf8");
}

/**
 * Write a UTF-8 text file.
 *
 * @param {string} filePath - File path to write.
 * @param {string} text - Complete replacement contents.
 */
export function writeText(filePath: string, text: string): void {
  fs.writeFileSync(filePath, text, "utf8");
}

/**
 * Replace a named generated Markdown block.
 *
 * @param {string} text - Source document containing generated block markers.
 * @param {string} name - Marker name from `BEGIN GENERATED: <name>`.
 * @param {string} content - Generated content to place between markers.
 * @returns {string} Updated document contents.
 * @throws {Error} When the named block markers are missing.
 */
export function replaceGeneratedBlock(text: string, name: string, content: string): string {
  const begin = `<!-- BEGIN GENERATED: ${name} -->`;
  const end = `<!-- END GENERATED: ${name} -->`;
  const pattern = new RegExp(`${escapeRegExp(begin)}[\\s\\S]*?${escapeRegExp(end)}`);
  if (!pattern.test(text)) {
    throw new Error(`Missing generated block markers for ${name}`);
  }
  return text.replace(pattern, `${begin}\n${content.trimEnd()}\n${end}`);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
