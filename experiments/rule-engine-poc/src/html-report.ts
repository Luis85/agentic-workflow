import type { ActionGlossary } from "./action-glossary.js";
import type { Condition, RuleEvaluation, Verdict, VerdictResult } from "./types.js";

export interface RenderContext {
  rulesPath: string;
  flagsPath: string;
  flags: Record<string, unknown>;
  generatedAt: string;
  /**
   * Recomputed prompt hash (current source + rules + schema). When set,
   * the report surfaces this in Provenance as the binding between the
   * extraction and the inputs the operator was supposed to read. If the
   * extraction's `__prompt_hash` matches, the report displays a
   * "verified" badge.
   */
  promptHash?: string;
  /**
   * Optional action glossary loaded from config. When provided, each
   * action is rendered as the human sentence with the slug demoted to a
   * trailing code chip. Absence is tolerated — fall back to slug-only.
   */
  actionGlossary?: ActionGlossary;
  /**
   * Validation gate state for the current render. "skipped" surfaces a
   * loud banner explaining that the verdict is unverified against the
   * flag schema and forbidden-fields policy.
   */
  validationStatus?: "validated" | "skipped" | "stale";
}

const VERDICT_PALETTE: Record<
  Verdict,
  { bg: string; border: string; fg: string; label: string }
> = {
  blocked: {
    bg: "#fdecea",
    border: "#d8281b",
    fg: "#7a160d",
    label: "Blocked",
  },
  "needs-attention": {
    bg: "#fff4e0",
    border: "#d18900",
    fg: "#6c4400",
    label: "Needs attention",
  },
  "ready-to-progress": {
    bg: "#e6f6ec",
    border: "#1f8a4c",
    fg: "#114a29",
    label: "Ready to progress",
  },
  unknown: {
    bg: "#eef0f3",
    border: "#737884",
    fg: "#3a3d44",
    label: "Unknown",
  },
};

const VERDICT_GLOSSARY: Record<Verdict, string> = {
  blocked:
    "At least one high-severity rule fired. Do not progress until the listed actions are taken.",
  "needs-attention":
    "Medium-severity signals fired. Progress is possible but the reviewer should weigh the listed actions.",
  "ready-to-progress":
    "All gating rules cleared. The stage may advance.",
  unknown:
    "No rule fired with non-zero weight. Usually means the extraction was insufficient to decide.",
};

function esc(value: unknown): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtJson(value: unknown): string {
  return esc(JSON.stringify(value));
}

function conditionSummary(c: Condition): string {
  const parts: string[] = [];
  if (c.eq !== undefined) parts.push(`eq=${fmtJson(c.eq)}`);
  if (c.ne !== undefined) parts.push(`ne=${fmtJson(c.ne)}`);
  if (c.gt !== undefined) parts.push(`gt=${c.gt}`);
  if (c.lt !== undefined) parts.push(`lt=${c.lt}`);
  if (c.in !== undefined) parts.push(`in=${fmtJson(c.in)}`);
  if (c.regex !== undefined) parts.push(`regex=${esc(c.regex)}`);
  if (c.exists !== undefined) parts.push(`exists=${c.exists}`);
  return parts.join(" ");
}

// Collect actions in priority-of-cause order: walk evaluations (which
// are already sorted priority desc, id asc by the engine) and emit each
// matched rule's contribution actions in evaluation order, deduplicated
// by first-seen. Machine consumers can still read result.actions for
// the alphabetised list.
function actionsInPriorityOrder(evaluations: RuleEvaluation[]): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const ev of evaluations) {
    if (!ev.contribution) continue;
    for (const a of ev.contribution.actions) {
      if (seen.has(a)) continue;
      seen.add(a);
      ordered.push(a);
    }
  }
  return ordered;
}

// Collect the flag names referenced by "flag missing in extraction"
// reasons across every condition of every rule, in first-seen order.
// Used to power the "blocker-by-absence" banner near the verdict card.
function missingFlagNames(evaluations: RuleEvaluation[]): {
  flags: string[];
  ruleCount: number;
} {
  const flagSeen = new Set<string>();
  const flags: string[] = [];
  let ruleCount = 0;
  for (const ev of evaluations) {
    // Codex round 12 P2: a rule that matched (e.g., when.any with one
    // branch satisfied and another branch missing) is NOT
    // "un-evaluable" — it contributed to the verdict. Only count
    // rules whose final outcome was determined by the missing input
    // (matched === false). Flag names still gather across all missing
    // conditions so the banner can name what the LLM didn't supply.
    let ruleHasMissing = false;
    for (const c of ev.conditions) {
      if (c.reason !== "flag missing in extraction") continue;
      ruleHasMissing = true;
      const name = c.condition.flag;
      if (!flagSeen.has(name)) {
        flagSeen.add(name);
        flags.push(name);
      }
    }
    if (ruleHasMissing && !ev.matched) ruleCount += 1;
  }
  return { flags, ruleCount };
}

function renderActionItem(slug: string, glossary?: ActionGlossary): string {
  const entry = glossary ? glossary[slug] : undefined;
  if (!entry) {
    return `<li><code>${esc(slug)}</code></li>`;
  }
  return `<li><span class="action-sentence">${esc(entry.human)}</span> <code class="action-slug">${esc(slug)}</code></li>`;
}

function renderEvaluationArticle(ev: RuleEvaluation): string {
  const cls = ev.matched ? "rule rule--matched" : "rule rule--skipped";
  const status = ev.matched ? "MATCHED" : "did not match";
  const conds = ev.conditions
    .map((c) => {
      // Distinguish "flag missing in extraction" (the extraction did
      // not supply the input — operator/LLM issue, yellow/warning)
      // from "value did not match" (the input was supplied but the
      // rule disagreed — domain signal, red/miss).
      let cls2: string;
      if (c.matched) {
        cls2 = "cond cond--ok";
      } else if (c.reason === "flag missing in extraction") {
        cls2 = "cond cond--missing";
      } else {
        cls2 = "cond cond--miss";
      }
      const reason = c.reason
        ? ` <span class="reason">(${esc(c.reason)})</span>`
        : "";
      return `<li class="${cls2}"><code>${esc(c.condition.flag)}</code> ${conditionSummary(c.condition)} &rarr; observed=<code>${fmtJson(c.observed)}</code>${reason}</li>`;
    })
    .join("");
  const contribution = ev.contribution
    ? `<p class="contribution">Contributes <strong>${VERDICT_PALETTE[ev.contribution.verdict].label}</strong> with weight <strong>${ev.contribution.weight}</strong>. Actions: ${ev.contribution.actions.map((a) => `<code>${esc(a)}</code>`).join(", ")}.</p>`
    : "";
  const stage = ev.rule.stage
    ? `<span class="badge">stage: ${esc(ev.rule.stage)}</span>`
    : "";
  const tags = (ev.rule.tags ?? [])
    .map((t) => `<span class="badge badge--tag">${esc(t)}</span>`)
    .join(" ");
  return `
<article class="${cls}">
  <header>
    <span class="status-pill">${status}</span>
    <h3><code>${esc(ev.rule.id)}</code></h3>
    <p class="rule-desc">${esc(ev.rule.description)}</p>
    <p class="meta">
      <span class="badge">priority: ${ev.rule.priority}</span>
      ${stage}
      ${tags}
      <span class="badge badge--hash" title="content hash of the rule">${esc(ev.rule.hash.slice(0, 12))}</span>
    </p>
  </header>
  <ul class="conditions">${conds}</ul>
  ${contribution}
</article>`;
}

export function renderHtmlReport(
  result: VerdictResult,
  ctx: RenderContext,
): string {
  const palette = VERDICT_PALETTE[result.verdict];
  const matched = result.evaluations.filter((e) => e.matched);
  const unmatched = result.evaluations.filter((e) => !e.matched);
  const matchedCount = matched.length;

  // Priority-of-cause action order (per UX research/17): walk matched
  // evaluations in engine order, dedupe by first-seen. result.actions
  // stays alphabetical for machine consumers.
  const orderedActions = actionsInPriorityOrder(result.evaluations);

  const tallyRows = (
    ["blocked", "needs-attention", "ready-to-progress", "unknown"] as Verdict[]
  )
    .map((v) => {
      const w = result.weightedTally[v];
      return `<tr><th scope="row">${VERDICT_PALETTE[v].label}</th><td class="num">${w}</td></tr>`;
    })
    .join("");

  const actionItems = orderedActions.length
    ? orderedActions.map((a) => renderActionItem(a, ctx.actionGlossary)).join("")
    : `<li class="muted">(none &mdash; no rule contributed an action)</li>`;

  const flagRows = Object.keys(ctx.flags)
    .sort()
    .map(
      (k) =>
        `<tr><th scope="row"><code>${esc(k)}</code></th><td><code>${fmtJson((ctx.flags as Record<string, unknown>)[k])}</code></td></tr>`,
    )
    .join("");

  // "What fired" section: only matched rules, in engine order (priority
  // desc, id asc). Rendered above the full audit trail so the reader
  // sees the answer before the long list of skipped rules.
  const whatFiredBody = matched.length
    ? matched.map((ev) => renderEvaluationArticle(ev)).join("")
    : `<p class="muted">No rule fired. The verdict reflects the absence of any positive signal &mdash; usually a sparse extraction.</p>`;

  // Audit trail: matched rules expanded inline, unmatched rules wrapped
  // in <details> collapsed by default. This trims the perceived length
  // of the report while keeping every rule one click away (UX
  // research/17).
  const auditMatched = matched.map((ev) => renderEvaluationArticle(ev)).join("");
  const auditUnmatched = unmatched
    .map(
      (ev) =>
        `<details class="rule-collapsed"><summary><code>${esc(ev.rule.id)}</code> &middot; <span class="muted">${esc(ev.rule.description)}</span> &middot; <span class="badge">priority: ${ev.rule.priority}</span></summary>${renderEvaluationArticle(ev)}</details>`,
    )
    .join("");

  const missing = missingFlagNames(result.evaluations);
  const missingBanner =
    missing.ruleCount > 0
      ? `<div class="banner banner--missing" role="note"><strong>${missing.ruleCount}</strong> rule${missing.ruleCount === 1 ? "" : "s"} could not be evaluated because the LLM did not supply <code>${missing.flags.map((f) => esc(f)).join("</code>, <code>")}</code>.</div>`
      : "";

  const skipBanner =
    ctx.validationStatus === "skipped"
      ? `<div class="banner banner--skip" role="alert"><strong>WARNING:</strong> validation gate was skipped (<code>--skip-validate</code>). Verdict and provenance are NOT verified against the flag schema or forbidden-fields policy.</div>`
      : "";

  // Reproduce command: render three flavours because the supported
  // shells disagree on quoting AND on variable expansion:
  // - POSIX (bash / zsh / sh): single-quote escape (' becomes '\'').
  //   Single quotes suppress $var expansion.
  // - cmd.exe: double-quote escape (" becomes ""). cmd doesn't
  //   expand $var; it expands %VAR%, but our paths don't carry %.
  // - PowerShell: single-quote escape (' becomes ''). Double quotes
  //   in PowerShell EXPAND $var and $(), which can mutate the path
  //   (Codex round 19 P2).
  const posixQuote = (s: string): string => `'${s.replace(/'/g, "'\\''")}'`;
  const cmdQuote = (s: string): string => `"${s.replace(/"/g, '""')}"`;
  const psQuote = (s: string): string => `'${s.replace(/'/g, "''")}'`;
  // Use a literal filename, NOT `<out.html>`: angle brackets are shell
  // I/O redirection on all three, so a copy-paste would silently send
  // --html no value (Codex round 18 P2).
  const reproCmdPosix = `npx tsx src/cli.ts ${posixQuote(ctx.rulesPath)} ${posixQuote(ctx.flagsPath)} --html out.html --quiet`;
  const reproCmdCmd = `npx tsx src/cli.ts ${cmdQuote(ctx.rulesPath)} ${cmdQuote(ctx.flagsPath)} --html out.html --quiet`;
  const reproCmdPwsh = `npx tsx src/cli.ts ${psQuote(ctx.rulesPath)} ${psQuote(ctx.flagsPath)} --html out.html --quiet`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Rule engine report &mdash; ${esc(ctx.flagsPath)}</title>
  <style>
    :root {
      --bg: #fdfdfc;
      --fg: #1d1f23;
      --muted: #6b7280;
      --border: #e3e5ea;
      --code-bg: #f4f5f7;
      --accent: ${palette.border};
      --accent-bg: ${palette.bg};
      --accent-fg: ${palette.fg};
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: var(--bg); color: var(--fg); }
    body {
      font: 15px/1.55 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      max-width: 980px;
      margin: 0 auto;
      padding: 32px 24px 64px;
    }
    code, pre, .mono { font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace; font-size: 0.92em; }
    code { background: var(--code-bg); padding: 1px 5px; border-radius: 3px; }
    h1 { font-size: 24px; margin: 0 0 4px; }
    h2 { font-size: 18px; margin: 32px 0 12px; border-bottom: 1px solid var(--border); padding-bottom: 6px; }
    h3 { font-size: 15px; margin: 4px 0; }
    .system-identity { margin: 6px 0 12px; font-size: 13px; color: var(--muted); }
    .system-identity .ts { color: var(--fg); font-weight: 500; font-variant-numeric: tabular-nums; }
    .verdict-card {
      background: var(--accent-bg);
      border-left: 6px solid var(--accent);
      color: var(--accent-fg);
      padding: 20px 24px;
      border-radius: 4px;
      margin: 16px 0 8px;
    }
    .verdict-card .label { text-transform: uppercase; letter-spacing: 0.05em; font-size: 12px; font-weight: 600; opacity: 0.7; }
    .verdict-card .value { font-size: 28px; font-weight: 700; margin: 2px 0 0; }
    .verdict-card .stats { margin: 8px 0 0; font-size: 13px; }
    .banner {
      padding: 10px 14px; border-radius: 4px; margin: 12px 0; font-size: 13px;
      border-left: 4px solid var(--border); background: var(--code-bg);
    }
    .banner--missing { background: #fff4e0; border-left-color: #d18900; color: #6c4400; }
    .banner--skip { background: #fdecea; border-left-color: #d8281b; color: #7a160d; }
    .summary-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-top: 16px;
    }
    @media (max-width: 540px) {
      .summary-grid { grid-template-columns: 1fr; }
    }
    table { border-collapse: collapse; width: 100%; font-size: 13px; }
    th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid var(--border); }
    th[scope="row"] { font-weight: 500; }
    td.num { text-align: right; font-variant-numeric: tabular-nums; }
    ul.actions { padding-left: 20px; margin: 0; }
    ul.actions li { margin: 4px 0; }
    .action-slug { font-size: 0.82em; color: var(--muted); margin-left: 4px; }
    .action-sentence { }
    .muted { color: var(--muted); }
    .rule { border: 1px solid var(--border); border-left: 4px solid var(--border); border-radius: 4px; padding: 14px 16px; margin: 10px 0; }
    .rule--matched { border-left-color: var(--accent); background: #fcfcfb; }
    .rule--skipped { opacity: 0.78; }
    .rule header { display: block; }
    .rule-collapsed { margin: 6px 0; }
    .rule-collapsed > summary {
      cursor: pointer; padding: 8px 10px; border: 1px solid var(--border); border-radius: 4px;
      background: #fafbfc; font-size: 13px;
    }
    .rule-collapsed > summary::marker { color: var(--muted); }
    .rule-collapsed[open] > summary { background: var(--code-bg); }
    .rule-collapsed .rule { margin-top: 6px; }
    .status-pill {
      display: inline-block; font-size: 10px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
      padding: 2px 6px; border-radius: 3px; background: var(--code-bg); color: var(--muted); margin-bottom: 4px;
    }
    .rule--matched .status-pill { background: var(--accent); color: white; }
    .rule-desc { margin: 4px 0 8px; color: var(--muted); font-size: 13px; }
    .meta { margin: 0 0 8px; }
    .badge {
      display: inline-block; background: var(--code-bg); color: var(--muted);
      padding: 1px 7px; border-radius: 3px; font-size: 11px; margin-right: 4px;
    }
    .badge--tag { background: #eef4fb; color: #234e7a; }
    .badge--hash { font-family: "SFMono-Regular", Consolas, monospace; }
    .badge--verified { background: #e6f6ec; color: #114a29; font-weight: 600; }
    ul.conditions { list-style: none; padding-left: 0; margin: 8px 0 0; }
    ul.conditions li { padding: 3px 0 3px 22px; position: relative; font-size: 13px; }
    ul.conditions li::before {
      position: absolute; left: 0; top: 3px;
      font-family: "SFMono-Regular", Consolas, monospace; font-size: 12px;
    }
    .cond--ok::before { content: "[+]"; color: #1f8a4c; }
    .cond--miss::before { content: "[-]"; color: #d8281b; }
    .cond--miss { background: #fdecea; border-radius: 3px; padding-right: 6px; }
    .cond--missing::before { content: "[?]"; color: #d18900; }
    .cond--missing { color: #d18900; background: #fff4e0; border-radius: 3px; padding-right: 6px; }
    .reason { color: var(--muted); font-style: italic; }
    .contribution { font-size: 13px; margin: 10px 0 0; padding: 8px 10px; background: var(--accent-bg); border-radius: 3px; color: var(--accent-fg); }
    .provenance { font-size: 12px; color: var(--muted); }
    .provenance code { word-break: break-all; }
    .provenance-preamble { font-size: 13px; color: var(--fg); margin: 6px 0 12px; }
    .reproduce { background: var(--code-bg); border: 1px solid var(--border); border-radius: 4px; padding: 10px 12px; margin: 12px 0; }
    .reproduce p { margin: 0 0 6px; font-size: 12px; color: var(--muted); }
    .reproduce pre { margin: 0; white-space: pre-wrap; word-break: break-all; font-size: 12px; }
    .legend { margin: 12px 0; font-size: 13px; }
    .legend summary { cursor: pointer; font-weight: 500; }
    .legend dl { margin: 8px 0 0; }
    .legend dt { font-weight: 600; margin-top: 6px; }
    .legend dd { margin: 0 0 4px 12px; color: var(--muted); }
    footer { margin-top: 36px; padding-top: 16px; border-top: 1px solid var(--border); font-size: 12px; color: var(--muted); }
  </style>
</head>
<body>
  <header>
    <h1>Rule engine report</h1>
    <p class="system-identity">
      Rule engine POC v${esc(result.engineVersion)} &mdash; deterministic verdict from extracted flags. LLM produces the flags; this engine produces the verdict and audit trail.<br>
      Generated <span class="ts">${esc(ctx.generatedAt)}</span>.
    </p>
  </header>

  ${skipBanner}

  <section class="verdict-card" aria-label="verdict">
    <div class="label">Verdict.</div>
    <div class="value">${esc(palette.label)}</div>
    <p class="stats">${matchedCount} rule${matchedCount === 1 ? "" : "s"} fired &middot; ${orderedActions.length} action${orderedActions.length === 1 ? "" : "s"} to take</p>
  </section>

  ${missingBanner}

  <details class="legend" aria-label="legend">
    <summary>Verdict tiers and audit-trail glyphs.</summary>
    <dl>
      <dt>Blocked</dt><dd>${esc(VERDICT_GLOSSARY.blocked)}</dd>
      <dt>Needs attention</dt><dd>${esc(VERDICT_GLOSSARY["needs-attention"])}</dd>
      <dt>Ready to progress</dt><dd>${esc(VERDICT_GLOSSARY["ready-to-progress"])}</dd>
      <dt>Unknown</dt><dd>${esc(VERDICT_GLOSSARY.unknown)}</dd>
      <dt><code>[+]</code></dt><dd>Condition matched against the extracted flags.</dd>
      <dt><code>[-]</code></dt><dd>Condition did not match (value was supplied but disagreed).</dd>
      <dt><code>[?]</code></dt><dd>Condition could not be evaluated because the flag was missing from the extraction.</dd>
    </dl>
  </details>

  <div class="summary-grid">
    <section aria-label="weighted tally">
      <h2>Weighted tally.</h2>
      <table>
        <thead><tr><th>Verdict tier</th><th class="num">Weight</th></tr></thead>
        <tbody>${tallyRows}</tbody>
      </table>
    </section>

    <section aria-label="actions to take">
      <h2>Take these actions.</h2>
      <ul class="actions">${actionItems}</ul>
    </section>
  </div>

  <section aria-label="extraction flags">
    <h2>Extraction flags. <span class="muted" style="font-size:13px; font-weight:400;">(input from the Orient quadrant)</span></h2>
    <table>
      <thead><tr><th>Flag</th><th>Value</th></tr></thead>
      <tbody>${flagRows}</tbody>
    </table>
  </section>

  <section aria-label="what fired">
    <h2>What fired.</h2>
    ${whatFiredBody}
  </section>

  <section aria-label="audit trail">
    <h2>Audit trail. <span class="muted" style="font-size:13px; font-weight:400;">(deterministic order: priority desc, id asc)</span></h2>
    ${auditMatched}
    ${auditUnmatched}
  </section>

  <section aria-label="provenance">
    <h2>Provenance.</h2>
    <p class="provenance-preamble">Provenance &mdash; these hashes let an auditor replay the verdict against a specific (engine, rules, source) tuple.</p>
    <p class="provenance">
      Engine version: <code>${esc(result.engineVersion)}</code><br>
      Ruleset hash: <code>${esc(result.rulesetHash.slice(0, 12))}&hellip;</code><br>
      Flags hash: <code>${esc(result.flagsHash.slice(0, 12))}&hellip;</code><br>${
        ctx.promptHash
          ? (() => {
              // The extraction's self-declared prompt hash. If it equals
              // the recomputed value (passed in as ctx.promptHash), the
              // extraction was produced against the same inputs the
              // operator is now reading; otherwise it's stale.
              const declared = (ctx.flags as Record<string, unknown>)["__prompt_hash"];
              const verified =
                typeof declared === "string" && declared === ctx.promptHash;
              const badge = verified
                ? ` <span class="badge badge--verified" title="extraction's __prompt_hash matches the recomputed value — this confirms the extraction was produced from the current source, not that the extracted flags are correct">verified</span>`
                : "";
              return `
      Prompt hash: <code>${esc(ctx.promptHash.slice(0, 12))}&hellip;</code>${badge}<br>`;
            })()
          : ""
      }
      Rules file: <code>${esc(ctx.rulesPath)}</code><br>
      Flags file: <code>${esc(ctx.flagsPath)}</code>
    </p>
    <div class="reproduce">
      <p>How to reproduce &mdash; run from <code>experiments/rule-engine-poc/</code>:</p>
      <p class="repro-label">POSIX (macOS, Linux, WSL, Git Bash):</p>
      <pre><code>${esc(reproCmdPosix)}</code></pre>
      <p class="repro-label">Windows cmd.exe:</p>
      <pre><code>${esc(reproCmdCmd)}</code></pre>
      <p class="repro-label">PowerShell (Windows / cross-platform):</p>
      <pre><code>${esc(reproCmdPwsh)}</code></pre>
      <p>Then verify the three hashes above match the values in the regenerated report.</p>
    </div>
  </section>

  <footer>
    experiments/rule-engine-poc &middot; same inputs &rarr; identical report, byte-for-byte (except the generated-at timestamp).
  </footer>
</body>
</html>
`;
}
