# 16 — JTBD Switch Interview Design

Field-research plan to validate (or refute) the three JTBDs sketched in
`research/03-positioning-jtbd.md` before more engineering goes into the rule-engine POC.
Pattern under test: **"LLM extracts structured flags; deterministic rules emit a verdict."**
Interviews must surface whether anyone is currently *struggling enough* with the alternative
to switch — not whether they think the idea is "cool" in the abstract.

> Status: research plan only. No interviews have been conducted. Every quote in
> §6 is illustrative scaffolding so the interviewer knows what a validating
> vs. refuting answer sounds like; none are attributable to a real participant.

## 1. Candidate segments and switch hypotheses

| # | Segment | Hypothesised Push (pain today) | Hypothesised Pull (what the POC offers) | Why they'd switch |
|---|---|---|---|---|
| **S1** | **Indie hackers / solo devs running Claude Code daily on their own repos** | "Claude told me my spec is ready; was it really?" Re-reading the chat to second-guess. | A printable HTML verdict they can keep beside their git log. | Lowest-friction adopters — they already paste prompts. |
| **S2** | **Engineering managers / staff engineers running quality gates over team output** | Reviews of agent-generated PRs are still done by eyeball; no consistent rubric. | A rule pack the team agrees on once, fires automatically per PR/feature. | Highest *budget* for governance tooling; slowest to switch. |
| **S3** | **Compliance / risk officers in regulated industries (fintech, health, EU AI Act–exposed)** | "Show me your model-governance evidence" → screenshots of chats. | Replayable, hash-stamped audit trail mappable to ISO 42001 / EU AI Act articles. | Strongest *required* pull; weakest hands-on AI fluency. |
| **S4** | **DevRel / PMs documenting agentic workflow patterns** | Their own pattern posts get cargo-culted; no way to test if readers actually got the same answer. | A shareable rule pack + verdict that proves the pattern reproduces. | Multiplier segment — they evangelise to S1 and S2. |
| **S5** | **AI engineers building agent products who need audit trails for customers** | Customers ask "why did your agent recommend X?" → "the LLM decided" doesn't fly. | Drop-in decision layer that yields rule-firing provenance per call. | Highest *willingness to pay* if it works; but most likely to build their own. |

**Most-likely-to-validate pick: S1.** They are the cheapest to recruit, they already
live inside the workflow the POC assumes (terminal + paste-into-LLM), and if *they*
don't feel the pull, the more demanding segments won't either. Full S1 script in §6.

## 2. Sampling and recruitment

Target **5 interviews per segment, 25 total**. Floor is 3/segment per the Sprint 2.0
heuristic ([AJ&Smart](https://ajsmart.com/design-sprint-2-0/)); 5 hits Nielsen's ~85%
coverage. JTBD recommends 12–20 to saturation *per job*; since we are testing
three candidate jobs across five segments, 25 is the leanest credible budget.

| Segment | n | Recruitment channel |
|---|---|---|
| S1 indie devs | 5 | Hacker News "Who is hiring/being hired"-style callout; `r/ClaudeAI`, `r/LocalLLaMA`, `r/SaaS`; Indie Hackers DM; replies to the original Reddit fact-checking thread. |
| S2 eng managers | 5 | LinkedIn warm intros via the maintainer's network; LeadDev Slack; Rands Leadership Slack. |
| S3 compliance | 5 | Hardest. ISACA chapters, EU AI Act practitioner LinkedIn groups, two specialist consultancies the maintainer can ask for one warm intro each. Pay-for-time may be required. |
| S4 DevRel / PMs | 5 | DevRel Collective Slack, Lenny's Newsletter community, Twitter/X DM to authors of recent "agentic workflow" posts. |
| S5 AI engineers | 5 | `r/LocalLLaMA`, `r/MachineLearning`, AI Engineer Discord, LangChain / LangGraph community channels. |

**Hard rule:** zero participants from the maintainer's day-job team or the Specorator
contributor list. If recruitment for S3 fails outright, document that as a finding
("compliance signal is hypothesised but unverified") rather than substitute a friendly proxy.

## 3. Switch-interview script structure (all segments)

Standard Re:Wired / Strategyn switch story, ~45 min, recorded with consent.

1. **First Thought** (5 min): *"Take me back to the first time you thought 'I wish I could prove why my AI tool gave me that answer.' What were you doing?"* — anchor a specific moment, not a generic opinion.
2. **Push (Pain)** (10 min): *"What about your current way of working pushed you to look for something better?"* Probe for the emotional core, not the feature wish.
3. **Pull (New way)** (10 min): *"When you imagined a better answer, what did it look like? Did you try anything? What happened?"*
4. **Anxiety (Holding back)** (10 min): *"What worried you about changing? What might break, what might you lose?"* This is where rule-engine adoption *actually* dies — surface it.
5. **Habit (Inertia)** (5 min): *"What's your current workaround? How long have you been doing it that way?"* Strong habit = high switching cost regardless of how good the pull is.
6. **Decision Trigger** (5 min): *"If you did switch, what would have to happen the week before? Who would have to say yes?"* — names the actual sale, not the user.

Forces of progress must net out *Push + Pull > Anxiety + Habit* for a switch to be plausible.

## 4. Validating vs refuting prompts (signal detection)

These are the specific probes that distinguish a real JTBD signal from polite agreement.

| Prompt | Validates if you hear… | Refutes if you hear… |
|---|---|---|
| "Tell me about the last time you wished you could show *exactly* why an AI tool gave a verdict." | A concrete recent moment, named stakes ("the customer asked", "audit was in three weeks"), already-tried workaround. | "Hmm, I can imagine that being useful." Generic. No specific incident. |
| "Walk me through what happens today when an agent's recommendation surprises you." | "I re-read the entire chat", "I ask it again hoping for a different answer", "I just override it without telling anyone". Frustration. | "I trust the model." Or: "I just don't use it for those decisions." (Means the JTBD doesn't exist for them.) |
| "If I gave you an HTML page that said 'verdict: blocked, because rule R-12 fired on flag `missing_changeset=true`', what would you do with it?" | "Send it to my PM / compliance / the dev who opened the PR." Names a downstream consumer. | "I'd still check the chat to be sure." (Means the audit trail isn't trusted, just decorative — the §07 trail-skipping failure mode pre-empted.) |
| "Who has to agree before you'd commit to running this every week?" | Names a real second human (manager, compliance, customer). | "Just me, I'd play with it." (Indie toy, not a JTBD — fine for S1, fatal for S2/S3/S5.) |
| "What would have to be true for you to *not* read the audit trail and just trust the green badge?" | Long, hesitant answer; calls out staleness, schema mismatch, model swap as required guarantees. | "If it looks right I'll trust it." (Means RAT-C / trust calibration is broken before they even start.) |

## 5. Mapping interviews to the three RATs

The interviews **cannot replace the RATs** but they can re-prioritise and pre-falsify them.

- **RAT-A (schema coverage).** Ask every participant to list the 5 flags they'd most want extracted from their own work artefacts. Compare against `rules/flag-schema.yaml`. **Refuted** if <60% of named flags exist in the schema and <30% can be added with one-line YAML. **Action:** if refuted, the schema is too quality-gates-shaped for the segments who would actually pay.
- **RAT-B (trust comparison).** Show two verdicts on the same artefact: one a plain LLM judgement, one a rule-engine HTML. Don't tell them which is which until they've stated which they'd act on. **Refuted** if <3 of 5 per segment pick the rule-engine output, *or* if they pick it but say "because it's prettier."
- **RAT-C (authoring time).** Hand a non-rules-expert the DSL reference and ask them to write 5 new rules covering their own domain. **Refuted** if median time >30 min or <3 of 5 rules pass `npm run report` first try. Authoring difficulty is the hidden killer — if only the maintainer can write rules, the rule pack becomes the bottleneck instead of the LLM.

Two interviews can include hands-on RAT-A/RAT-B exercises in the same session.
RAT-C wants its own 1-hour session.

## 6. Cheap pre-research (mine before recruiting)

Before paying for 25 hours of interviews, mine signal that's already on the public internet.

- The **origin Reddit thread** on r/artificial fact-checking — re-read every top-level comment for switch-language ("I used to…", "the problem with just asking the LLM is…").
- **r/LocalLLaMA, r/ClaudeAI, r/ChatGPTCoding** — search `"audit trail" agent`, `"deterministic" LLM`, `"why did" claude said`, `"trust the model"`. Note every comment that names a *moment* of distrust, not a feature wish.
- **GitHub Issues across `langchain`, `langgraph`, `crewai`, `inngest agent-kit`, `openai-agents`** — search for issues mentioning `audit`, `replay`, `deterministic`, `reproducible verdict`. Existing issues = pre-existing demand.
- **Hacker News searches** via `hn.algolia.com` for `LLM judge`, `LLM as critic`, `replay agent decision`. The volume + tone of replies tells you whether the JTBD is felt or just admired.
- **EU AI Act / ISO 42001 community forums** — searches on the IAPP and ISACA forums for `"AI agent" governance evidence`. If S3 has zero hits, S3 is theoretical not real.
- **The Codex / Claude Code / Cursor changelogs** — every change that adds "explain why" or "trace" is a competing answer to the same JTBD. List them.
- **Reverse Twitter/X search** for `"told me my code is fine"` + `claude OR chatgpt OR cursor` — captures the after-the-fact "I shouldn't have trusted it" tweet.

Pre-research output: a 1-page **demand-signal log** with ≥ 15 dated quotes, each tagged
to a segment and a JTBD candidate. If the log is empty, the JTBD is conjectural and
interviews will be confirmation theatre.

## 7. Failure criteria (the kill switch)

Decision rule the facilitator should commit to *before* the first interview, per §3.6 of the Discovery Track.

- **Go ("JTBD is real, build more"):** ≥ 3 of 5 interviews in **at least two of S1/S2/S5** surface a concrete recent struggling moment, name a downstream consumer for the verdict, *and* would re-use the tool weekly without prompting. RAT-A must not be refuted.
- **Pivot:** signal is strong in one segment only (e.g. only S3), or the named JTBD is adjacent but not the one in `research/03-positioning-jtbd.md` (e.g. "I want help authoring rules" rather than "I want trustworthy verdicts"). Re-frame and re-run Phase 1 with the new framing.
- **No-go ("JTBD is weak, stop"):** <3 of 5 surface a struggling moment in **any** segment, or the dominant theme is "the LLM is fine, I just override it." The POC stands as an engineering exercise; no further investment.

Inconclusive (e.g. recruitment failed for S3) is **not** a Go. Mark and stop.

## 8. Sample full interview script — S1 (indie hacker / solo dev)

**Recruitment line (DM/email):**
> *"I'm researching how solo devs working with Claude Code / Cursor decide when to trust an AI-generated recommendation. 45 minutes, recorded, no sales pitch, $50 gift card. Interested?"*

**Pre-interview:** confirm they ship code with AI assistance weekly; confirm they are not on the Specorator contributor list.

**Opening (2 min):** *"Thanks for the time. I'm not going to show you anything I built — I want to understand how you currently work. Everything you say is anonymised. Is recording OK?"*

**First Thought (5 min):**
- *"Walk me through the last time an AI tool gave you a recommendation about your own code or spec and you weren't sure whether to trust it."*
- Probe: *When was that? What were you working on? What did the AI actually say?*
- Probe: *What did you do in the next 60 seconds?*

**Push (10 min):**
- *"What did that feel like in the moment?"*
- *"Has that happened before? How often?"*
- *"What's the worst version of that you remember — when not trusting it (or trusting it wrongly) actually cost you something?"*
- *"What were you using before you used [Claude Code / Cursor]? Was this better or worse?"*

**Pull (10 min):**
- *"If you could rewind that moment and have anything appear on your screen to help you decide, what would it be?"*
- *"Have you tried building or finding anything like that? What happened?"*
- (If they describe something rule-like) *"Walk me through how you'd want to author the thing that decides."*

**Anxiety (10 min):**
- *"If someone gave you a tool that produced a verdict — green / red / yellow — on your spec or code, what would worry you about using it?"*
- *"What's the worst way that tool could be wrong?"*
- *"Whose problem would it become if it was wrong?"*

**Habit (5 min):**
- *"What's your actual current workaround? Walk me through what you did yesterday."*
- *"How long have you been doing it that way?"*

**Decision trigger (5 min):**
- *"If you were going to add a new tool to your weekly workflow, what would have to be true? Who, if anyone, would have to OK it?"*
- *"What would make you abandon it after week 2?"*

**Closing probe (the RAT-B card-sort, 5 min):**
- Show two artefacts side-by-side: a Claude chat saying "your spec looks ready to implement" *vs* a one-page HTML showing `verdict: ready-to-progress`, the firing rule, and the flags. Don't say which you built.
- *"If both of these came to you on the same morning, which would you act on? Why? What would you do with the other one?"*

**Score immediately after** (interviewer, not participant): Push 1–5, Pull 1–5, Anxiety 1–5, Habit 1–5. A switch is plausible only when (Push + Pull) − (Anxiety + Habit) ≥ +3.

---

**Recommendation to facilitator:** mine the pre-research log first (§6, half a day). If it produces < 15 dated demand-signal quotes across S1/S2/S5, **do not run interviews yet** — the framing in `research/03-positioning-jtbd.md` may need a Pivot pass before recruiting. If the log clears, run S1 first (cheapest, fastest), make the Go/Pivot/No-go call after the fifth S1 interview, and only commit to S2–S5 if S1 produces a Go signal.
