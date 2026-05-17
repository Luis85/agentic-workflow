import type { CollectedFile } from "./context.js";
import type { FlagSchema } from "./flag-schema.js";
import type { LoadedRule } from "./types.js";
import { FORBIDDEN_FIELDS, PROMPT_HASH_FIELD } from "./validate.js";

export interface BuildPromptInput {
  targetId: string;
  targetLabel: string;
  flagSchema: FlagSchema;
  rules: LoadedRule[];
  files: CollectedFile[];
  promptHash?: string;
}

export function buildExtractionPrompt(input: BuildPromptInput): string {
  const { targetId, targetLabel, flagSchema, rules, files, promptHash } = input;

  const schemaRows = Object.entries(flagSchema)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, entry]) => {
      const allowed = entry.allowed_values
        ? ` Allowed: ${JSON.stringify(entry.allowed_values)}.`
        : "";
      const stage = entry.stage ? ` (stage: ${entry.stage})` : "";
      return `- \`${name}\` (\`${entry.type}\`)${stage} — ${entry.description}${allowed} Example: \`${JSON.stringify(entry.example)}\`.`;
    })
    .join("\n");

  // Build the response template with __prompt_hash FIRST when set.
  // JS object key order follows insertion order for string keys, so
  // inserting promptHash before the schema entries makes it the first
  // key the LLM sees in JSON output — harder to drop accidentally.
  const templateObj: Record<string, unknown> = {};
  if (promptHash) {
    templateObj[PROMPT_HASH_FIELD] = promptHash;
  }
  for (const [name, entry] of Object.entries(flagSchema)) {
    templateObj[name] = entry.example;
  }
  const responseTemplate = JSON.stringify(templateObj, null, 2);

  const promptHashLine = promptHash
    ? `\n<!-- prompt-hash: ${promptHash} -->\n`
    : "";

  const promptHashRule = promptHash
    ? `\n7. **Include \`"${PROMPT_HASH_FIELD}": "${promptHash}"\`** in your JSON output exactly as shown. The engine uses this to detect stale extractions when the source files change.`
    : "";

  const ruleSummary = rules
    .map((r) => `- \`${r.id}\` (priority ${r.priority}) — ${r.description}`)
    .join("\n");

  const sourceBlocks = files
    .map((f) => {
      const lang = guessLang(f.relativePath);
      // Use a fence longer than any backtick run inside the file so the
      // file's own ``` blocks don't prematurely close the prompt fence.
      const fence = pickFence(f.content);
      return `### \`${f.relativePath}\`${f.truncated ? " _(truncated)_" : ""}\n\n${fence}${lang}\n${f.content}\n${fence}`;
    })
    .join("\n\n");

  // The prompt uses XML tags as primary structure (Claude-friendly) with
  // markdown headers as redundancy (GPT/Gemini-friendly). Opening an
  // `<output>` tag at the end is a forcing function: the next token the
  // model emits has to look like the start of valid JSON.
  return `# Extraction request — ${targetLabel}${promptHashLine}
<role>
You are an evidence extractor for a deterministic rule engine — not a fact-checker, not an assistant, not a reviewer. Your only job is to read the source material in \`<source>\` and emit structured flags in \`<output>\`.

A separate engine consumes your flags and produces a verdict. If you add interpretation, you defeat the purpose: the verdict becomes unreproducible and the audit chain breaks.
</role>

<rules>
1. Respond with **a single JSON object** inside \`<output>...</output>\`. Nothing before, nothing after.
2. **No prose, no markdown, no code fence**, no preamble like "Here is the JSON", no postamble like "Let me know if you need anything else".
3. **Do NOT include any of these fields:** ${FORBIDDEN_FIELDS.map((f) => `\`${f}\``).join(", ")}. They are verdict-shaped; the engine produces the verdict, not you.
4. **Omit any flag you cannot determine** from the source. Do not guess. A missing flag is correct behaviour — the engine surfaces it as "flag missing in extraction" and the rule that needed it does not fire.
5. Each flag value must match the declared type. Booleans are \`true\`/\`false\` not \`"true"\`/\`"false"\`.
6. If you genuinely cannot extract anything (source is empty or unrelated), respond with \`<output>{}</output>\`.${promptHashRule}
</rules>

<flag_schema>
${schemaRows}
</flag_schema>

<rules_consuming_these_flags note="for your context — do not reproduce in the output">
${ruleSummary}
</rules_consuming_these_flags>

<source target_id="${targetId}">
${sourceBlocks}
</source>

<response_template note="copy the structure, edit values to match the source, REMOVE keys you cannot determine">
\`\`\`
${responseTemplate}
\`\`\`
</response_template>

<after_you_respond>
The user will save your JSON to \`extractions/${targetId}.json\` and run \`npm run report\`. The rule engine deterministically maps your flags to a verdict tier (\`blocked\` / \`needs-attention\` / \`ready-to-progress\` / \`unknown\`) and emits an HTML report.
</after_you_respond>

<output>
`;
}

function guessLang(path: string): string {
  if (path.endsWith(".md") || path.endsWith(".mdx")) return "markdown";
  if (path.endsWith(".yaml") || path.endsWith(".yml")) return "yaml";
  if (path.endsWith(".json")) return "json";
  if (path.endsWith(".ts") || path.endsWith(".tsx")) return "typescript";
  if (path.endsWith(".js") || path.endsWith(".mjs")) return "javascript";
  return "text";
}

// Pick a backtick fence longer than any run in the content. Markdown
// allows fences of length >= 3 and requires the closing fence to match
// the opening fence length, so a fence longer than any inner run
// guarantees the source block's own fences don't close ours.
export function pickFence(content: string): string {
  let max = 2;
  for (const m of content.matchAll(/`+/g)) {
    if (m[0].length > max) max = m[0].length;
  }
  return "`".repeat(max + 1);
}
