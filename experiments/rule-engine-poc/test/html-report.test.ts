// Unit tests for the HTML report renderer. The renderer is a pure
// function: VerdictResult + RenderContext -> string. We assert on
// substrings the reviewers explicitly called for (research/17, 18, 20,
// 21) so a future refactor cannot silently drop them.

import { describe, expect, it } from "vitest";
import { evaluate } from "../src/engine.js";
import { renderHtmlReport, type RenderContext } from "../src/html-report.js";
import { loadRulesFromString } from "../src/loader.js";
import type { ActionGlossary } from "../src/action-glossary.js";
import type { ExtractionFlags } from "../src/types.js";

const RULES_YAML = `
- id: a-blocks-when-flag-true
  description: Blocks when ci_failing is true.
  priority: 100
  when:
    all:
      - flag: ci_failing
        eq: true
  then:
    verdict: blocked
    weight: 100
    actions: [kick-ci, page-oncall]
  tags: [ci]

- id: b-needs-attention-when-design-risk
  description: Needs attention when design_risk is open.
  priority: 50
  when:
    all:
      - flag: design_risk_open
        eq: true
  then:
    verdict: needs-attention
    weight: 50
    actions: [schedule-design-review]
  tags: [design]

- id: c-ready-when-shipping
  description: Ready when ship_ready is true.
  priority: 10
  when:
    all:
      - flag: ship_ready
        eq: true
  then:
    verdict: ready-to-progress
    weight: 10
    actions: [advance-stage]
  tags: [release]

- id: d-needs-extra-flag
  description: Rule that depends on a never-supplied flag.
  priority: 20
  when:
    all:
      - flag: never_supplied
        eq: true
  then:
    verdict: needs-attention
    weight: 20
    actions: [supply-flag]
  tags: [coverage]
`;

const rules = loadRulesFromString(RULES_YAML, "html-report.test.ts");

function baseCtx(overrides: Partial<RenderContext> = {}): RenderContext {
  return {
    rulesPath: "rules/test.yaml",
    flagsPath: "fixtures/test.json",
    flags: {},
    generatedAt: "2026-05-17T10:00:00.000Z",
    ...overrides,
  };
}

describe("renderHtmlReport: 'What fired' section", () => {
  it("emits a 'What fired.' section listing only matched rules", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));

    expect(html).toContain("What fired.");
    // Matched rule shows up before the audit-trail section.
    const whatFired = html.indexOf("What fired.");
    const auditTrail = html.indexOf("Audit trail.");
    expect(whatFired).toBeGreaterThan(-1);
    expect(auditTrail).toBeGreaterThan(whatFired);
    // The fall-back "no rule fired" sentence is not emitted when at
    // least one rule matched.
    const whatFiredBody = html.slice(whatFired, auditTrail);
    expect(whatFiredBody).toContain("a-blocks-when-flag-true");
    expect(whatFiredBody).not.toContain("No rule fired.");
  });

  it("emits a placeholder when no rule fired", () => {
    const flags: ExtractionFlags = {};
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    expect(html).toContain("No rule fired");
  });

  it("replaces 'x of N rules matched' with 'N rules fired'", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    expect(html).toContain("1 rule fired");
    expect(html).not.toMatch(/\d+ of \d+ rules matched/);
  });
});

describe("renderHtmlReport: audit trail collapse", () => {
  it("wraps non-matched rules in <details> and leaves matched rules inline", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    // Unmatched rules are wrapped in collapsed <details>.
    expect(html).toContain('<details class="rule-collapsed">');
    // Matched rule's article shows up outside any <details>.
    const auditStart = html.indexOf("Audit trail.");
    const provenanceStart = html.indexOf("Provenance.");
    const trail = html.slice(auditStart, provenanceStart);
    // The first article inside the trail is the matched rule, inline.
    const firstArticle = trail.indexOf("<article");
    const firstDetails = trail.indexOf("<details");
    expect(firstArticle).toBeGreaterThan(-1);
    expect(firstArticle).toBeLessThan(firstDetails);
  });
});

describe("renderHtmlReport: blocker-by-absence banner", () => {
  it("renders the banner with the count and missing flag names", () => {
    // ci_failing is supplied so rule A matches; rules B, C, D reference
    // flags absent from the extraction so the banner should report 3.
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    expect(html).toContain(`<div class="banner banner--missing"`);
    expect(html).toContain("<strong>3</strong>");
    expect(html).toContain("could not be evaluated");
    expect(html).toContain("<code>never_supplied</code>");
    expect(html).toContain("<code>design_risk_open</code>");
    expect(html).toContain("<code>ship_ready</code>");
  });

  it("singularises 'rule' when only one rule is missing a flag", () => {
    // Supply everything except `never_supplied` so rule D is the only
    // one missing a flag.
    const flags: ExtractionFlags = {
      ci_failing: true,
      design_risk_open: false,
      ship_ready: false,
    };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    expect(html).toContain("<strong>1</strong> rule could not be evaluated");
  });

  it("does not count rules that matched despite a missing branch", () => {
    // Codex round 12 P2: a `when.any` rule with one branch matched and
    // another branch missing is NOT un-evaluable — it contributed to
    // the verdict. The banner must not claim the rule failed on absence.
    const inlineRules = loadRulesFromString(
      `
- id: any-rule-one-branch-matches
  description: matches when either flag is true
  priority: 50
  when:
    any:
      - flag: present_flag
        eq: true
      - flag: never_supplied
        eq: true
  then:
    verdict: needs-attention
    weight: 10
    actions: []
`,
      "any-with-missing-branch",
    );
    const flags: ExtractionFlags = { present_flag: true };
    const result = evaluate(inlineRules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    expect(html).not.toContain('<div class="banner banner--missing"');
  });

  it("omits the banner DOM element when no rule references a missing flag", () => {
    // Supply every flag the rule set asks for so no rule reports
    // "flag missing in extraction".
    const flags: ExtractionFlags = {
      ci_failing: false,
      design_risk_open: false,
      ship_ready: true,
      never_supplied: false,
    };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    // The CSS selector .banner--missing always appears in the
    // stylesheet; assert on the absence of the rendered DOM element.
    expect(html).not.toContain('<div class="banner banner--missing"');
  });
});

describe("renderHtmlReport: action ordering and glossary", () => {
  it("renders actions in priority-of-cause order, not alphabetical", () => {
    // Rule A (priority 100) contributes [kick-ci, page-oncall]; rule C
    // (priority 10) contributes [advance-stage]. Alphabetical order
    // would be [advance-stage, kick-ci, page-oncall]; priority-of-cause
    // order is [kick-ci, page-oncall, advance-stage].
    const flags: ExtractionFlags = { ci_failing: true, ship_ready: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    // Pluck the "Take these actions." block.
    const start = html.indexOf("Take these actions.");
    const end = html.indexOf("</ul>", start);
    const block = html.slice(start, end);
    const kick = block.indexOf("kick-ci");
    const page = block.indexOf("page-oncall");
    const advance = block.indexOf("advance-stage");
    expect(kick).toBeGreaterThan(-1);
    expect(page).toBeGreaterThan(kick);
    expect(advance).toBeGreaterThan(page);
    // result.actions remains the alphabetised list for machine consumers.
    expect(result.actions).toEqual(
      ["advance-stage", "kick-ci", "page-oncall"].sort(),
    );
  });

  it("renders human sentences when an action glossary is supplied", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const glossary: ActionGlossary = {
      "kick-ci": { human: "Re-run the failing CI job." },
      "page-oncall": { human: "Page the on-call for triage." },
    };
    const html = renderHtmlReport(
      result,
      baseCtx({ flags, actionGlossary: glossary }),
    );
    expect(html).toContain("Re-run the failing CI job.");
    expect(html).toContain('<code class="action-slug">kick-ci</code>');
  });

  it("falls back to bare slugs when no glossary is supplied", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    // Match the action LI shape: bare slug only, no sentence markup.
    expect(html).toMatch(/<li><code>kick-ci<\/code><\/li>/);
    expect(html).toMatch(/<li><code>page-oncall<\/code><\/li>/);
    // The demoted-slug class only appears inside an LI when a sentence
    // is rendered — must NOT appear when no glossary is supplied.
    expect(html).not.toMatch(/<li>[^<]*<span class="action-sentence"/);
  });

  it("falls back to bare slug when the glossary lacks an entry", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const glossary: ActionGlossary = {
      // page-oncall present, kick-ci absent.
      "page-oncall": { human: "Page the on-call." },
    };
    const html = renderHtmlReport(
      result,
      baseCtx({ flags, actionGlossary: glossary }),
    );
    expect(html).toContain("Page the on-call.");
    // kick-ci has no human sentence -> bare slug.
    expect(html).toMatch(/<li><code>kick-ci<\/code><\/li>/);
  });
});

describe("renderHtmlReport: provenance reframing", () => {
  it("emits the auditor preamble and the reproduce block", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    expect(html).toContain(
      "these hashes let an auditor replay the verdict against a specific (engine, rules, source) tuple",
    );
    expect(html).toContain("How to reproduce");
    expect(html).toContain("npx tsx src/cli.ts");
    expect(html).toContain("rules/test.yaml");
    expect(html).toContain("fixtures/test.json");
  });

  it("shell-quotes paths in the reproduce command so spaces don't break it", () => {
    // Codex rounds 12/17/19: render three forms — POSIX, cmd.exe,
    // PowerShell — because each uses different quoting + expansion.
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(
      result,
      baseCtx({
        flags,
        rulesPath: "My Projects/rules.yaml",
        flagsPath: "extractions with spaces/x.json",
      }),
    );
    // POSIX + PowerShell: single quotes (HTML-escaped to &#39;).
    expect(html).toContain("&#39;My Projects/rules.yaml&#39;");
    expect(html).toContain("&#39;extractions with spaces/x.json&#39;");
    // cmd.exe: double quotes (HTML-escaped to &quot;).
    expect(html).toContain("&quot;My Projects/rules.yaml&quot;");
    expect(html).toContain("&quot;extractions with spaces/x.json&quot;");
    // All three labels appear.
    expect(html).toContain("POSIX");
    expect(html).toContain("cmd.exe");
    expect(html).toContain("PowerShell");
  });

  it("PowerShell repro form uses single quotes so $var stays literal", () => {
    // Codex round 19 P2: PowerShell double-quoted strings expand
    // $var / $(...) — single quotes suppress that. The PowerShell
    // labelled block must use single quotes so a path like
    // 'src/$something/x.json' is reproduced literally.
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(
      result,
      baseCtx({
        flags,
        rulesPath: "My$Projects/rules.yaml",
        flagsPath: "src/$something/x.json",
      }),
    );
    const psStart = html.indexOf("PowerShell");
    expect(psStart).toBeGreaterThan(-1);
    const psBlock = html.slice(psStart, psStart + 800);
    expect(psBlock).toContain("&#39;My$Projects/rules.yaml&#39;");
    expect(psBlock).toContain("&#39;src/$something/x.json&#39;");
  });

  it("truncates ruleset and flags hashes to 12-char prefixes", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    // Full hash should NOT appear inline.
    expect(html).not.toContain(result.rulesetHash);
    expect(html).not.toContain(result.flagsHash);
    expect(html).toContain(result.rulesetHash.slice(0, 12));
    expect(html).toContain(result.flagsHash.slice(0, 12));
  });
});

describe("renderHtmlReport: system-identity header and timestamp", () => {
  it("renders the engine-version identity paragraph above the verdict card", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(
      result,
      baseCtx({ flags, generatedAt: "2026-05-17T10:00:00.000Z" }),
    );
    expect(html).toContain(`Rule engine POC v${result.engineVersion}`);
    expect(html).toContain("deterministic verdict from extracted flags");
    // Generated-at must appear above the verdict card.
    const ts = html.indexOf("2026-05-17T10:00:00.000Z");
    const verdictCard = html.indexOf('class="verdict-card"');
    expect(ts).toBeGreaterThan(-1);
    expect(ts).toBeLessThan(verdictCard);
  });
});

describe("renderHtmlReport: verdict-tier + glyph legend", () => {
  it("emits a collapsed legend explaining tiers and glyphs", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    expect(html).toMatch(/<details class="legend"[^>]*>/);
    expect(html).toContain("Verdict tiers and audit-trail glyphs");
    expect(html).toContain("Ready to progress");
    expect(html).toMatch(/<code>\[\+\]<\/code>/);
    expect(html).toMatch(/<code>\[-\]<\/code>/);
    expect(html).toMatch(/<code>\[\?\]<\/code>/);
  });
});

describe("renderHtmlReport: cond--miss row wash", () => {
  it("declares a faint-red background for .cond--miss", () => {
    const flags: ExtractionFlags = { ci_failing: false };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    // The CSS rule is emitted regardless; assert its presence.
    expect(html).toMatch(/\.cond--miss\s*\{[^}]*background:\s*#fdecea/);
  });
});

describe("renderHtmlReport: mobile fallback", () => {
  it("declares a single-column summary grid below 540px", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    expect(html).toMatch(
      /@media\s*\(max-width:\s*540px\)\s*\{[^}]*\.summary-grid\s*\{\s*grid-template-columns:\s*1fr;/,
    );
  });
});

describe("renderHtmlReport: trust calibration", () => {
  it("renders the --skip-validate banner when validationStatus is 'skipped'", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(
      result,
      baseCtx({ flags, validationStatus: "skipped" }),
    );
    expect(html).toContain("banner--skip");
    expect(html).toContain("validation gate was skipped");
    expect(html).toContain("--skip-validate");
  });

  it("omits the skip banner DOM element for validated runs", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(
      result,
      baseCtx({ flags, validationStatus: "validated" }),
    );
    // The CSS selector .banner--skip is always emitted; assert on the
    // absence of the rendered DOM element.
    expect(html).not.toContain('<div class="banner banner--skip"');
  });

  it("emits a verified badge with the clarifying tooltip when prompt hash matches", () => {
    const flags: ExtractionFlags = {
      ci_failing: true,
      __prompt_hash: "abc123def456789",
    };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(
      result,
      baseCtx({ flags, promptHash: "abc123def456789" }),
    );
    expect(html).toContain("badge--verified");
    expect(html).toContain(
      "this confirms the extraction was produced from the current source, not that the extracted flags are correct",
    );
  });
});

describe("renderHtmlReport: section headers (sentence-case + period)", () => {
  it.each([
    ["Verdict."],
    ["What fired."],
    ["Audit trail."],
    ["Provenance."],
    ["Weighted tally."],
    ["Take these actions."],
    ["Extraction flags."],
  ])("emits section header %s", (header) => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    expect(html).toContain(header);
  });

  it("does not emit the prior 'Suggested actions' heading", () => {
    const flags: ExtractionFlags = { ci_failing: true };
    const result = evaluate(rules, flags);
    const html = renderHtmlReport(result, baseCtx({ flags }));
    // The verb has switched from passive ("Suggested") to imperative
    // ("Take these"). Make sure the old heading is gone.
    expect(html).not.toContain("<h2>Suggested actions</h2>");
  });
});
