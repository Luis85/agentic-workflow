---
title: Extraction prompt patterns
folder: experiments/rule-engine-poc/research
description: Research on how to write LLM extraction prompts that maximise schema-conformance and minimise the "verdict-not-flags" failure mode for the paste-into-chat workflow.
entry_point: false
---

# Extraction prompt patterns for `npm run plan`

**Date:** 2026-05-17
**Branch:** `claude/rule-engine-poc-gO5yq`  **PR:** #525
**Audience:** designer of the `npm run plan` prompt generator and the validator that follows it.
**Constraint:** the user pastes the prompt into Claude.ai / ChatGPT / Claude Code and pastes the JSON back. No API access, so constrained decoding (OpenAI `json_schema` strict, Anthropic `output_format`, Gemini `response_schema`) is **off the table** as a backstop — we lean entirely on prompt shape plus client-side validation.

## 1. Why the "verdict instead of flags" failure mode happens

Post-RLHF chat models are tuned to be helpful, conversational, and to "answer the question." When the source material asks an evaluative question ("is this claim true?"), the chat surface biases the model toward producing a *judgment* with prose ("Based on the evidence, this is mostly true because…") instead of the *evidence flags* the rule engine needs. This is the same root cause as the broader "JSON bleed" pattern documented in 2025–2026 write-ups: the model defaults to being readable for a human rather than parseable for a downstream machine ([Stop begging for JSON](https://www.ignorance.ai/p/stop-begging-for-json), [5 Ways LLMs Break JSON](https://medium.com/@mtdevworks2025/5-ways-llms-break-json-and-how-to-fix-them-f67fd8be5ba2)).

Three contributing forces:

- **Instruction averaging.** If the prompt says both "be a fact-checker" and "extract flags," the model collapses the two into a hybrid.
- **Salience of the question over the format.** Long source material with an obvious question crowds out the formatting block at the bottom.
- **Helpfulness reflex.** Anthropic explicitly notes that Claude Opus 4.7 "interprets prompts more literally" and will not generalise, which is good for us — but earlier models and GPT-class models still volunteer commentary unless they are starved of permission to do so ([Anthropic prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)).

## 2. Structured-output techniques: what we can vs cannot use

| Technique | API-only? | Useful for paste workflow? |
|---|---|---|
| OpenAI `response_format: {type: "json_schema", strict: true}` | API-only | No — but mirror its *schema discipline* in-prompt ([OpenAI docs](https://developers.openai.com/api/docs/guides/structured-outputs)) |
| OpenAI legacy `json_object` mode | API-only | No |
| Anthropic `output_format` / strict tool use | API-only (Sonnet 4.5, Opus 4.1+) | No, but pattern is informative ([Anthropic structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)) |
| Gemini `response_schema` / `response_json_schema` | API-only | No ([Gemini structured output](https://ai.google.dev/gemini-api/docs/structured-output)) |
| Assistant prefill (`{` opening) | API-only, and dropped on Claude Opus 4.6+ ([prefill docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prefill-claudes-response)) | No |
| **XML tag scaffolding** | Works anywhere | **Yes — primary tool** ([Anthropic XML tags](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/use-xml-tags)) |
| **Schema-in-prompt + few-shot** | Works anywhere | **Yes — primary tool** |
| **Hard delimiter markers** (`---BEGIN JSON---` / `---END JSON---`) | Works anywhere | **Yes — fallback parser hook** |
| **Client-side validate-then-retry** | n/a | **Yes — required** |

The takeaway: in the paste workflow, we are replicating constrained decoding socially through prompt shape plus a validator at the bottom of the funnel.

## 3. Prompt-engineering patterns worth adopting

- **Role narrowing.** Cast the model as an "evidence extractor" not a "fact-checker." Add: "You do not produce verdicts. A separate deterministic rule engine consumes your flags."
- **Schema in-prompt with allowed enums.** Inline JSON schema with `type`, `required`, `enum` constraints, and a per-field one-liner; explicit "no extra fields" rule ([Mastering JSON Prompting](https://machinelearningmastery.com/mastering-json-prompting-for-llms/)).
- **"Omit if uncertain" rule.** State per-field defaults (`null`, `[]`, `""`) and tell the model: "If you cannot find the flag with high confidence, omit/null it. Do not infer."
- **Few-shot, 2–3 examples.** Cover (a) typical positive case, (b) edge case with mostly-null fields, (c) refusal-shaped input where the answer is "no flags." Final example carries outsized weight, so put the cleanest one last ([Few-shot guide](https://mem0.ai/blog/few-shot-prompting-guide)).
- **Chain-of-verification, light version.** Single-pass two-block: ask the model first to think in `<scratchpad>` (which we discard) and emit JSON only in `<output>`. The full CoVe loop ([arXiv 2309.11495](https://arxiv.org/abs/2309.11495)) is multi-call and overkill for the paste flow.
- **Refusal handling.** Define a sentinel: "If you decline to answer, still emit `{\"refused\": true, \"reason\": \"…\"}` so the rule engine has something deterministic to handle."
- **End the prompt with the response marker.** Closing with `<output>` (and nothing after) primes continuation in-format ([SurePrompts JSON guide](https://sureprompts.com/blog/structured-output-prompting-guide)).

## 4. Paste-specific failure modes to defend against

1. **Markdown code-fence wrapping** (` ```json … ``` `). Most common across Claude and GPT-4o.
2. **Preamble prose** ("Here's the extracted JSON:").
3. **Postamble offer** ("Let me know if you'd like me to refine any flag.").
4. **Multiple JSON blocks** when the model "shows its work" first then the final.
5. **Helpful extra fields** ("confidence_explanation", "summary").
6. **Smart-quote contamination** when copy-paste passes through editors.
7. **JSONL drift** — one object per line instead of an array.
8. **Verdict bleed** — the failure mode we most fear: a `verdict` or `assessment` field appears unbidden.

Defences:

- The validator must strip a single outer ```` ``` ```` (or ```` ```json ```` ) fence before parsing.
- The validator must reject (not silently ignore) unknown fields, including `verdict`/`assessment`/`conclusion`. Loud failure trains the user to re-run.
- Use `<output>` and `</output>` XML anchors as a secondary extractor when fences are absent.
- Normalise smart quotes before `JSON.parse`. Consider [`json-repair`](https://github.com/mangiucugna/json_repair) as a last-resort opt-in flag — but default to strict.

## 5. Should we ship a `validate` script? Yes.

Recommendation: add `npm run validate` (separate from `report`) that:

1. Reads pasted text from stdin or a file path.
2. Strips one layer of code fence; falls back to `<output>` tag extraction.
3. Parses; on failure, prints the offending excerpt and the JSON parser error position.
4. Validates against the canonical schema (we already need it for `report`). Use Ajv or Zod; either is fine.
5. Lists violations grouped by type: unknown field, wrong enum, missing required, type mismatch, **forbidden-field** (the verdict-bleed guard).
6. Exits non-zero on any violation so it can be CI-gated.

`report` should call the validator internally and refuse to run on invalid input. The user message should read like: "Your pasted JSON has 2 issues; fix them in chat or re-run `plan`."

## 6. Frontier-model tweaks (2026)

- **Claude Opus 4.7 / Sonnet 4.6 / Haiku 4.5.** Respect XML tags strongly. Explicit literal instruction following — say "omit," not "consider omitting." Keep the prompt short; Opus 4.7 calibrates verbosity and may over-think long preambles ([Anthropic best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)).
- **GPT-4o / o1 / GPT-5-class.** XML tags work but are not native; markdown headers (`## Schema`, `## Examples`, `## Source`) work equally well. GPT models are the most prone to markdown-fence wrapping — the validator must handle this.
- **Gemini 2.x / 3.** Tend to add prose around JSON even with strong instructions; mitigations are the same. Public reports note that explicit "no prose, no code fence, only raw JSON" instructions matter more for Gemini than for Claude ([Medium: Begging, Threatening, and JSON-ing](https://medium.com/google-cloud/structured-output-with-gemini-models-begging-borrowing-and-json-ing-f70ffd60eae6)).
- **One prompt, all three.** Use XML tags as primary structure (Claude-friendly) and add markdown section headers as comments (GPT/Gemini-friendly). Both groups will tolerate the other.

## 7. Anti-patterns observed in the wild

- Asking for "JSON or prose, your choice." Never give the option.
- Mixing instruction and data inline ("Extract flags from: <pasted text>"). Always wrap data in a tagged block.
- Saying "be accurate" without saying "if uncertain, omit." Models then guess.
- Letting examples drift in shape from the schema. Examples set the shape more strongly than the schema does — they must be byte-identical to schema expectations.
- Negative-only instructions ("don't add prose"). Pair with positive: "Your entire response is a single JSON object inside `<output>` tags."
- Asking the model to "include a confidence and reasoning" inline. Reasoning belongs in `<scratchpad>` (discarded) or in a dedicated `evidence` array field — not free-form alongside the JSON.
- Telling the model the rules. Leak the rule-engine logic to the model and it will short-circuit to the verdict. Keep the rules out of the extraction prompt.

## 8. Recommended prompt skeleton

```text
<role>
You are a structured-evidence extractor. You read source material and
emit JSON flags that describe what evidence is or is not present.
You DO NOT issue verdicts, conclusions, or assessments. A separate
deterministic rule engine consumes your flags and produces the verdict.
</role>

<task>
Extract flags from the source material in <source>. Emit a single JSON
object inside <output> tags. No prose, no code fence, no commentary.
</task>

<schema>
{
  "type": "object",
  "additionalProperties": false,
  "required": ["flags"],
  "properties": {
    "flags": {
      "type": "object",
      "additionalProperties": false,
      "properties": {
        "<flag_name>": { "type": "boolean", "description": "..." },
        "<evidence_quote>": { "type": ["string","null"], "description": "exact quote or null" }
      }
    },
    "refused": { "type": "boolean" },
    "reason":  { "type": "string" }
  }
}
</schema>

<rules>
- Omit or null any flag you cannot determine with high confidence.
- Do NOT add fields beyond the schema, even if the source invites them.
- Do NOT include "verdict", "assessment", "conclusion", "summary", or "recommendation".
- Quotes in `evidence_quote` must be verbatim from <source>.
- If you decline to extract, emit {"refused": true, "reason": "..."} inside <output>.
</rules>

<examples>
  <example>
    <source>...short positive example...</source>
    <output>{ "flags": { ... } }</output>
  </example>
  <example>
    <source>...edge case with mostly nulls...</source>
    <output>{ "flags": { ... } }</output>
  </example>
</examples>

<source>
{{PASTE SOURCE MATERIAL HERE}}
</source>

Think privately in <scratchpad> if you need to. Discard it.
Then emit JSON only inside <output>…</output>. Nothing after </output>.

<output>
```

Pair with: validator strips one code fence, falls back to `<output>` extraction, rejects unknown fields, rejects forbidden fields (`verdict` etc.), and emits actionable error messages.

## 9. Recommendation

Adopt the skeleton in §8 as the `npm run plan` template. Ship `npm run validate` per §5 as a hard prerequisite for `report`. Treat the forbidden-field list as the canonical guard against verdict bleed; expand it whenever a real run produces a new offender. Revisit if/when we move from paste to API — at that point swap the prompt scaffold for native structured outputs and keep the validator as a defence-in-depth layer.

## Sources

- [Anthropic — Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Anthropic — Use XML tags to structure prompts](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/use-xml-tags)
- [Anthropic — Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Anthropic — Prefill Claude's response](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prefill-claudes-response)
- [OpenAI — Structured outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs)
- [Google — Gemini structured output](https://ai.google.dev/gemini-api/docs/structured-output)
- [arXiv 2309.11495 — Chain-of-Verification reduces hallucination](https://arxiv.org/abs/2309.11495)
- [Stop begging for JSON — Charlie Guo](https://www.ignorance.ai/p/stop-begging-for-json)
- [Mastering JSON Prompting for LLMs](https://machinelearningmastery.com/mastering-json-prompting-for-llms/)
- [Few-Shot Prompting: Everything You Need to Know in 2026](https://mem0.ai/blog/few-shot-prompting-guide)
- [Structured Output Prompting Guide (SurePrompts, 2026)](https://sureprompts.com/blog/structured-output-prompting-guide)
- [5 Ways LLMs Break JSON (And How to Fix Them)](https://medium.com/@mtdevworks2025/5-ways-llms-break-json-and-how-to-fix-them-f67fd8be5ba2)
- [Structured Output with Gemini Models (Google Cloud Community)](https://medium.com/google-cloud/structured-output-with-gemini-models-begging-borrowing-and-json-ing-f70ffd60eae6)
- [json_repair — last-resort recovery library](https://github.com/mangiucugna/json_repair)
