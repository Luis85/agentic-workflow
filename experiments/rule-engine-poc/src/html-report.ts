import type { VerdictResult, Verdict } from "./types.js";

interface RenderContext {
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

function conditionSummary(c: import("./types.js").Condition): string {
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

export function renderHtmlReport(
  result: VerdictResult,
  ctx: RenderContext,
): string {
  const palette = VERDICT_PALETTE[result.verdict];
  const matchedCount = result.evaluations.filter((e) => e.matched).length;
  const totalCount = result.evaluations.length;

  const tallyRows = (
    ["blocked", "needs-attention", "ready-to-progress", "unknown"] as Verdict[]
  )
    .map((v) => {
      const w = result.weightedTally[v];
      return `<tr><th scope="row">${VERDICT_PALETTE[v].label}</th><td class="num">${w}</td></tr>`;
    })
    .join("");

  const actionItems = result.actions.length
    ? result.actions.map((a) => `<li><code>${esc(a)}</code></li>`).join("")
    : `<li class="muted">(none — no rule contributed an action)</li>`;

  const flagRows = Object.keys(ctx.flags)
    .sort()
    .map(
      (k) =>
        `<tr><th scope="row"><code>${esc(k)}</code></th><td><code>${fmtJson((ctx.flags as Record<string, unknown>)[k])}</code></td></tr>`,
    )
    .join("");

  const evaluations = result.evaluations
    .map((ev) => {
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
    })
    .join("");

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
    .summary-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-top: 16px;
    }
    table { border-collapse: collapse; width: 100%; font-size: 13px; }
    th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid var(--border); }
    th[scope="row"] { font-weight: 500; }
    td.num { text-align: right; font-variant-numeric: tabular-nums; }
    ul.actions { padding-left: 20px; margin: 0; }
    ul.actions li { margin: 4px 0; }
    .muted { color: var(--muted); }
    .rule { border: 1px solid var(--border); border-left: 4px solid var(--border); border-radius: 4px; padding: 14px 16px; margin: 10px 0; }
    .rule--matched { border-left-color: var(--accent); background: #fcfcfb; }
    .rule--skipped { opacity: 0.78; }
    .rule header { display: block; }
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
    .cond--missing::before { content: "[?]"; color: #d18900; }
    .cond--missing { color: #d18900; background: #fff4e0; border-radius: 3px; padding-right: 6px; }
    .reason { color: var(--muted); font-style: italic; }
    .contribution { font-size: 13px; margin: 10px 0 0; padding: 8px 10px; background: var(--accent-bg); border-radius: 3px; color: var(--accent-fg); }
    .provenance { font-size: 12px; color: var(--muted); }
    .provenance code { word-break: break-all; }
    footer { margin-top: 36px; padding-top: 16px; border-top: 1px solid var(--border); font-size: 12px; color: var(--muted); }
  </style>
</head>
<body>
  <header>
    <h1>Rule engine report</h1>
    <p class="muted">Deterministic verdict from extracted flags &mdash; "LLM extracts, rules decide".</p>
  </header>

  <section class="verdict-card" aria-label="verdict">
    <div class="label">Verdict</div>
    <div class="value">${esc(palette.label)}</div>
    <p class="stats">${matchedCount} of ${totalCount} rules matched &middot; ${result.actions.length} suggested action${result.actions.length === 1 ? "" : "s"}</p>
  </section>

  <div class="summary-grid">
    <section aria-label="weighted tally">
      <h2>Weighted tally</h2>
      <table>
        <thead><tr><th>Verdict tier</th><th class="num">Weight</th></tr></thead>
        <tbody>${tallyRows}</tbody>
      </table>
    </section>

    <section aria-label="suggested actions">
      <h2>Suggested actions</h2>
      <ul class="actions">${actionItems}</ul>
    </section>
  </div>

  <section aria-label="extraction flags">
    <h2>Extraction flags <span class="muted" style="font-size:13px; font-weight:400;">(input from the Orient quadrant)</span></h2>
    <table>
      <thead><tr><th>Flag</th><th>Value</th></tr></thead>
      <tbody>${flagRows}</tbody>
    </table>
  </section>

  <section aria-label="audit trail">
    <h2>Audit trail <span class="muted" style="font-size:13px; font-weight:400;">(deterministic order: priority desc, id asc)</span></h2>
    ${evaluations}
  </section>

  <section aria-label="provenance">
    <h2>Provenance</h2>
    <p class="provenance">
      Engine version: <code>${esc(result.engineVersion)}</code><br>
      Ruleset hash: <code>${esc(result.rulesetHash)}</code><br>
      Flags hash: <code>${esc(result.flagsHash)}</code><br>${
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
                ? ` <span class="badge badge--verified" title="extraction's __prompt_hash matches the recomputed value">verified</span>`
                : "";
              return `
      Prompt hash: <code>${esc(ctx.promptHash.slice(0, 12))}&hellip;</code>${badge}<br>`;
            })()
          : ""
      }
      Rules file: <code>${esc(ctx.rulesPath)}</code><br>
      Flags file: <code>${esc(ctx.flagsPath)}</code>
    </p>
  </section>

  <footer>
    Generated ${esc(ctx.generatedAt)} &middot; experiments/rule-engine-poc &middot; same inputs &rarr; identical report, byte-for-byte (except this timestamp).
  </footer>
</body>
</html>
`;
}
