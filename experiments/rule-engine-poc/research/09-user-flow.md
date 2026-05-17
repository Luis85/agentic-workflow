# 09 — User flow: plan / report workflow UX audit

UX audit of the proposed two-step `plan` / `report` workflow that turns the rule engine from a fixture-replay demo into a tool a developer or PM can point at their own project. Audience: terminal-only POC users with no UI surface beyond CLI output and a self-contained HTML report.

## Narrative walkthrough

A PM clones the repo, runs `npm install`, then `npm run plan` because the README told her to. The command finishes with no obvious next step — twelve files appear under `prompts/`, but the terminal returned to the prompt. She opens `prompts/req-coverage.md`, sees a wall of instructions, and isn't sure whether to copy the whole file or just the fenced block. She pastes it into Claude.ai. Claude returns JSON in a code fence; she copies it, opens a new file at `extractions/req-coverage.json`, pastes, saves. She repeats for eleven more targets — and by target three is asking herself whether she has to do all twelve before `report` will run, or whether partial coverage is allowed. She runs `npm run report`. The browser pops open. The verdict is `blocked`. She trusts it, but doesn't immediately notice that two of the matched rules fired only because a flag was missing from her extraction, not because the underlying signal was bad. She closes the tab. The loop's biggest UX risk is not the verdict — it's the silent gap between "I pasted what the LLM gave me" and "the engine treated three flags as absent".

## Findings

### Flow gaps and friction points

- **F1 — `plan` exits silently.** After writing prompts, print a numbered next-step block: `1) open prompts/<id>.md  2) paste into your AI tool  3) save the JSON it returns to extractions/<id>.json  4) run npm run report`. The first-time user's biggest question after `plan` is "now what" — answer it inline, don't make them re-read the README.
- **F2 — Partial coverage is undefined.** The user doesn't know whether `report` requires all targets present or tolerates partial. Decide explicitly, document it in the prompt footer and in `report`'s opening line ("Found 7 of 12 extractions — proceeding; missing targets will be reported as `unknown`"). Silence here will be read as "I did something wrong".
- **F3 — Round-trip ambiguity at paste time.** LLMs return JSON inside fences, with prose around it. The prompt must explicitly say "return ONLY a JSON object, no prose, no fences" *and* the prompt footer must show the user how to strip fences if their tool added them. A `npm run report -- --tolerate-fences` flag that strips ```` ```json ```` and ```` ``` ```` envelopes is a kindness.

### Empty / loading / error states

| Condition | Required output |
|---|---|
| (a) no config | `plan`: `No config found at ./rule-engine.config.yaml. Run \`npm run plan -- --init\` to scaffold one, or pass --config <path>.` Exit 2. |
| (b) config has zero targets | `plan`: `Config loaded but lists zero targets. Add at least one target under \`targets:\` — see docs/config.md for the shape.` Exit 2. |
| (c) target id not in config | `report --target <id>`: `Target "<id>" not in config. Known targets: a, b, c.` Exit 2. |
| (d) extraction file missing | `report`: warn per target `[missing] extractions/<id>.json — skipping; rules referencing this target will report \`unknown\`.` Continue; do not abort. |
| (e) extraction file is invalid JSON | `report`: `extractions/<id>.json: invalid JSON at line 14, column 3 — <message>. Fix the file and re-run. (Tip: most LLM tools wrap JSON in \`\`\`json fences — strip them.)` Exit 2 for that target; continue the rest. |
| (f) extraction references flags not in schema | `report`: `extractions/<id>.json: unknown flags ignored: tone_friendliness, vibe_score. (Known flags for this target: ...)` — warn, do not block. Render the warnings prominently in the HTML report's header. |
| (g) browser open fails | `report`: `Report written to reports/<id>.html. Failed to open browser automatically (<reason>). Open the file manually: file:///abs/path`. Never fail the command on open-failure. |

Loading: both commands take noticeable time on a real project. Emit one line per target processed (`[1/12] req-coverage … prompt written`), not a spinner. Spinners are hostile to log capture and screen readers.

### Discoverability

The README currently leads with the single-shot CLI. **Invert it.** The plan/report flow should be the primary "Run it" section; the `npx tsx src/cli.ts ...` single-shot becomes an "Advanced: replay a fixture" subsection further down. First-time users want the loop they came for, not the demo plumbing.

Add a 4-line preamble above the new "Run it" block: what the loop does, what they need (an AI chat tool of their choice), how long it takes (rough order of magnitude per target), and where the verdict ends up. Anything less and the README hides the seams the user has to cross.

### Prompt file UX

- **Single `.md` file per target.** Keep it greppable and copy-pasteable; multi-file is friction for no payoff.
- **Structured sections, fixed order:** (1) `# Prompt — paste everything below into Claude/ChatGPT/Claude Code`, (2) the actual prompt body with the schema and the source material, (3) `---`, (4) `## What to do with the response` footer explaining where to save the JSON, what filename, and what to do if the LLM wrapped it in fences.
- **Include the target id and the expected output path verbatim in the footer** (`Save the JSON below as: extractions/req-coverage.json`) so the user does not have to compute the filename.
- **Stamp the prompt with the rules-file hash and prompt version** at the bottom. When the rule set changes, regenerated prompts will differ — users need to see why.

### HTML report UX (now that the human is in the loop)

The current report is built for replay, not authorship. Add:

- A **"Your extractions" header strip** listing each extraction file consumed with its file mtime and hash, so the user can see at a glance which targets are stale.
- A **per-flag provenance row**: for each evaluated rule, show the extraction file the flag came from. A user who disagrees with a flag needs a one-click path back to the file to edit.
- An explicit **"Disagree with a flag? Edit `extractions/<id>.json` and re-run `npm run report`"** callout near the verdict — the loop's whole point is human-in-the-loop, but nothing on the page hints at that.
- **Highlight `flag missing in extraction` failures distinctly** from `condition not satisfied` failures. Today both look like `[ ]` in the terminal output; in the HTML they need a separate visual treatment (warning row vs failed row) and a count in the header.
- **Re-run hint at the bottom**: the exact `npm run report` command, including any flags the user passed.

### Naming

`plan` and `report` describe artifacts, not user intent. `plan` is also overloaded across CI/IaC tooling (`terraform plan`). Stronger pair:

- **`extract`** (verb, matches the OODA Orient quadrant vocabulary already used in the docs) and **`evaluate`** (verb, matches the engine API `evaluate()`).
- Acceptable second choice: `prompts` / `report` — noun + noun, also unambiguous.
- Avoid `prepare` / `render` (too generic) and `generate` / `score` (engine never "scores" — it emits verdicts; reusing "score" undermines the article's core distinction).

Recommendation: rename to **`extract` / `evaluate`** and keep `plan` / `report` as deprecated aliases for one minor version.

### Accessibility (terminal)

- **ASCII first; Unicode opt-in.** Box-drawing characters and emojis break in restricted terminals, ssh sessions, and screen readers. Stick to `[+]` / `[ ]` / `[!]` markers (already the pattern in `src/cli.ts`).
- **Color is decoration, not signal.** Always pair color with a text token (`VERDICT: BLOCKED` not just a red bar). Respect `NO_COLOR=1` and detect non-TTY stdout.
- **Bounded line width.** Wrap at 80 columns by default; tables should degrade to key-value pairs when wider than the terminal.
- **One line per state change.** Screen readers handle line-delimited progress (`[3/12] ...`) far better than redraw-in-place spinners.
- **HTML report**: keep the current no-JS, single-file design; add `<html lang="en">`, real `<th>` headers on tables, and a meaningful `<title>` per target so browser tabs are distinguishable.

## Requirements coverage

This audit is a UX consult, not a PRD; coverage maps to the bullets in the request:

| Request bullet | Where addressed |
|---|---|
| Primary flow walkthrough | "Narrative walkthrough" |
| Empty / loading / error states (a–g) | "Empty / loading / error states" table |
| Discoverability / README structure | "Discoverability" |
| Prompt file UX | "Prompt file UX" |
| HTML report UX changes | "HTML report UX" |
| Naming | "Naming" |
| Accessibility | "Accessibility (terminal)" |
