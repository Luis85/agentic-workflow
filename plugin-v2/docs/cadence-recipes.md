---
title: Goal Loop — Cadence Recipes
description: Opt-in recipes for wiring /goal:run to an external scheduler — cron, GitHub Actions, systemd timers. The plugin schedules nothing.
folder: plugin-v2/docs
---

# Goal Loop — Cadence Recipes

> Recurring goals declare a `cadence` in `goal-state.md`, but the plugin schedules nothing — cadence is **informational** (see [`memory/constitution.md`](../memory/constitution.md) and [`customizing.md`](customizing.md)). This doc gives you three baseline ways to wire `/goal:run <slug>` to a scheduler when you actually want time-based execution.

Pick the recipe whose surface you already own. Schedulers are an operational decision, not a method decision; the Goal Loop runs identically under any of them.

---

## Recipe 1 — cron

**When to use.** You have a host running 24/7 with `cron` available and you want a low-ceremony daily or weekly trigger.

**Crontab entry.** Daily at 09:00 local time. Replace `claude-code` with your CLI binary path; replace `my-daily-brief` with your goal slug.

```cron
# m h  dom mon dow   command
  0 9  *   *   *     cd /path/to/project && claude-code /goal:run my-daily-brief >> goals/my-daily-brief/cron.log 2>&1
```

**Timezone caveats.** `cron` uses the system timezone. If your host is UTC and you wanted local time, either change the entry's hour or set `CRON_TZ=Europe/Berlin` (or equivalent) at the top of your crontab. Daylight-saving transitions cause one missed or doubled run per year — note it; do not auto-recover. The orchestrator's history will show the gap.

---

## Recipe 2 — GitHub Actions

**When to use.** The goal lives in a GitHub-hosted repository and you want the run history and logs in the same place as the goal artifacts.

**Sample workflow.** `.github/workflows/goal-daily.yml`:

```yaml
name: Goal Loop — daily brief

on:
  schedule:
    - cron: "0 9 * * *"   # 09:00 UTC; adjust to your fleet timezone
  workflow_dispatch:

permissions:
  contents: write   # required to commit updated goals/<slug>/ artifacts

jobs:
  run:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Install Claude Code CLI
        run: |
          # adopter-owned step — install the CLI you actually use
          curl -fsSL https://example.invalid/install.sh | sh

      - name: Run the loop
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
        run: claude-code /goal:run my-daily-brief

      - name: Commit artifacts
        run: |
          git config user.name  "goal-loop-bot"
          git config user.email "goal-loop-bot@users.noreply.github.com"
          git add goals/
          git diff --cached --quiet || git commit -m "goal-loop: my-daily-brief $(date -u +%Y-%m-%dT%H:%MZ)"
          git push
```

**Auth caveats.** Schedule triggers run as `github-actions[bot]`; if branch protection requires reviewed commits, the bot will fail to push. Either exempt the workflow with a deploy key / fine-grained PAT, or have the job open a PR instead of pushing directly. Never bypass the act gate to make a workflow run unattended — the act gate is a human check by construction.

---

## Recipe 3 — systemd timer

**When to use.** The goal runs on a Linux host you already manage with systemd, and you want the timer logs in `journalctl`.

**Service unit.** `/etc/systemd/system/goal-loop-daily.service`:

```ini
[Unit]
Description=Goal Loop — daily brief

[Service]
Type=oneshot
WorkingDirectory=/srv/project
ExecStart=/usr/local/bin/claude-code /goal:run my-daily-brief
StandardOutput=append:/var/log/goal-loop/daily.log
StandardError=append:/var/log/goal-loop/daily.err
User=goal-loop
```

**Timer unit.** `/etc/systemd/system/goal-loop-daily.timer`:

```ini
[Unit]
Description=Goal Loop — daily brief (timer)

[Timer]
OnCalendar=*-*-* 09:00:00
Persistent=true
AccuracySec=1min

[Install]
WantedBy=timers.target
```

Enable with `systemctl enable --now goal-loop-daily.timer`. `Persistent=true` runs a missed trigger on boot if the host was off at scheduled time.

---

## What NOT to do

These rules apply to every recipe above. Violating any one of them collapses the human-in-the-loop contract.

- **Do not auto-approve the act gate.** Reversible, low-risk actions may be auto-approved only when the goal explicitly declares `act_gate: low-risk-auto`. A scheduler does not get to weaken the policy. See [Article III](../memory/constitution.md).
- **Do not run irreversible actions without a human.** Irreversible actions always require a human Act gate regardless of policy. A scheduled trigger is not a human. See [Article V](../memory/constitution.md).
- **Do not chain iterations without intermediate review.** One iteration at a time per [Article VI](../memory/constitution.md). If a scheduled run produces `outcome: continue`, the next iteration runs on the next cadence tick — not immediately, unless your goal explicitly says so and your gate policy is sound.
- **Do not silently swallow errors.** If the scheduler-driven run fails (CLI crash, network blip, missing source), the failure goes to the human, not into the void. Cron jobs that mail nothing on error are a footgun; configure stderr capture or a notification step.

## See also

- [`hooks-recipes.md`](hooks-recipes.md) — opt-in hooks for surfacing goal state in interactive sessions.
- [`customizing.md`](customizing.md) — broader extension points.
- [`usage-patterns.md`](usage-patterns.md) — which goal shapes typically need a cadence.
- [`memory/constitution.md`](../memory/constitution.md) — the gates a scheduler must not weaken.

## Periodic Notes integration (Obsidian)

For recurring goals on a daily cadence, adopters can wire daily briefs to Obsidian's **Periodic Notes** plugin (`liamcain/obsidian-periodic-notes`) so each day's brief shows up in the Daily Notes calendar.

**Setup:**

1. Install Periodic Notes.
2. In its Settings, set **Daily Notes folder** to `goals/<your-recurring-goal-slug>/archive/brief/`.
3. Set **Daily Notes format** to `YYYY-MM-DD`.
4. Configure your scheduler (cron / GitHub Actions / systemd from the recipes above) to also write a date-only-named copy of `brief.md` to `goals/<slug>/archive/brief/<YYYY-MM-DD>.md` after each `/goal:run`.

Now your daily briefs surface in Obsidian's calendar view; clicking a date opens the brief from that day.

**Why date-only filenames here**

The brief archive convention in the plugin is `<iso-timestamp>.md` (e.g. `2026-01-15T07-30-00.md`). Periodic Notes only matches date-only filenames. Adopters who want both keep the iso-timestamp archive **and** symlink (or duplicate, if symlinks aren't an option on their platform) to a date-only filename in the same folder. The plugin itself doesn't ship this — it's a per-adopter scheduler concern.
