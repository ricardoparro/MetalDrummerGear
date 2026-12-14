# Loop Watchdog

A scheduled liveness check on the whole automation system. The loops grade
themselves, so when the pipeline silently breaks or stalls, nothing flags it —
the workflow "succeeds", the digest looks thin but not broken, and silence reads
as health. The watchdog puts an **external** check on top: it inspects the loops
from the GitHub API, and when something is wrong it **alerts via Telegram** (the
same channel the digest uses) plus a single auto-maintained umbrella issue.

## Why this exists

It was built after Roadie ran 51 minutes, opened **0 PRs**, and spammed one
issue **2000×**. Every individual signal looked "green": the run completed, no
workflow errored. The watchdog's drought check (below) catches exactly that
shape — output went to zero while the backlog was non-empty.

## What it checks

| # | Check | Alerts when |
| --- | --- | --- |
| 1 | **Critical-workflow failure** | the most recent run of any critical workflow has `conclusion` ∈ `{failure, cancelled, startup_failure, timed_out}`. Still-running runs are not judged. |
| 2 | **Roadie output drought** | `roadie/*` PRs opened in 24h = 0 **and** PRs merged in 24h = 0 **and** open `ai-fix` > 0. (The exact 0-PR stall.) Quota-aware (2026-07-28): drain.sh no-ops gracefully on an exhausted subscription, so those runs still show `conclusion: success`; when every completed Roadie run in the window logs the same failover signature as a quota-limited CEO/SEO run, the drought is reported as a ⏳ quota pause instead of "needs attention". |
| 3 | **Stale scheduled workflow** | a critical workflow's most recent run is older than **2× its expected interval + 1h buffer**. Lenient to avoid false alarms from a single skipped run. |
| 4 | **Verifier snapshot freshness** | `.agents/seo/indexation-snapshot.md` / `gsc-watch-snapshot.md` last commit is older than **8 days** (best-effort, via the commits API; skipped if not tracked). |

### Critical workflows + expected intervals

| Workflow | Expected interval (h) | Notes |
| --- | --- | --- |
| `roadie.yml` | 14 | Daytime-only; 14h covers the overnight gap so a quiet night never trips stale. |
| `roadie-night-fleet.yml` | 24 | |
| PR merger | 1 | [Hopper](runner-pilot.md) reports via the `ops-pr-merger` label every scheduled pass. If `pr-merger.yml` is reactivated, monitoring uses its hosted runs. |
| `ceo-agent.yml` | 7 | Runs every six hours with an hour of scheduling slack. |
| `seo-agent.yml` | 7 | Same cadence as editorial approval. |
| `daily-digest.yml` | 14 | Checks the last completed run on main, including confirmation of Telegram delivery. |
| `check-gsc-watched-queries.yml` (L1) | 168 | Weekly. |
| `check-llm-citations.yml` (L2) | 168 | Weekly. |
| `check-indexation.yml` (L3) | 168 | Weekly. |
| `check-structured-data.yml` | 168 | Weekly. |

The stale threshold is always `interval × 2 + 1h`, so e.g. PR Merger only alerts
after ~3h of silence, Roadie after ~29h, the weekly verifiers after ~15 days.

## Outputs

- **Telegram** — on any alert, one HTML message: `🚨 Loop Watchdog` + a bullet
  list of alerts and a link to the Actions tab. The watchdog, digest and search
  alerts use the same Telegram client. A failed connection can retry once over
  IPv4 before sending the request. An ambiguous response after transmission
  needs inspection to avoid duplicate messages. A missing confirmation fails
  the hosted job. The watchdog still records the incident in GitHub.
- **Umbrella issue** — a single durable record titled `🚨 Loop Watchdog …`,
  label `ops`, with a hidden marker. Upserted like the other loops: **open** when
  the first alert appears, **edit in place + comment** while alerts persist,
  **close** with an all-clear comment when everything passes again.
- **Weekly heartbeat** — when healthy, the watchdog sends one confirmation on
  the first attempt of the 07:00 UTC schedule on the heartbeat day
  (`WATCHDOG_HEARTBEAT_DAY`, default `Mon`).

## Behaviour guarantees

- **A reported incident counts as success.** A red watchdog run means the
  check or one of its reporting steps failed. Check the incident issue too.
- **Quiet by default.** No Telegram on a healthy non-heartbeat run.

## Pieces

| File | Role |
| --- | --- |
| `.agents/scripts/watchdog.cjs` | Pure Node. Collects state from the GitHub REST API, runs the pure alert evaluators, sends Telegram + upserts the umbrella issue. |
| `.github/workflows/watchdog.yml` | Runs at 07:00, 13:00 and 19:00 UTC or on manual dispatch. Reads Actions and repository data and maintains the incident issue. Runs `--self-test` and offline Telegram tests before the live check. |

## Flags

| Flag | Effect |
| --- | --- |
| `--self-test` | Runs the pure alert-evaluation functions against inline fixtures (failed-run → 1 alert, healthy set → 0, 0-PR + backlog → drought, stale workflow/snapshot). **No network.** Exit 1 on any mismatch. |
| `--dry-run` | Prints the Telegram message + issue body instead of sending/upserting. |

## Required secrets

All already configured — no new ones:

- `GITHUB_TOKEN` (auto in Actions) — read workflows/PRs/issues, write the issue.
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — same secrets the digest uses.

## Local run

```bash
# Pure logic, no network — must pass before push.
node .agents/scripts/watchdog.cjs --self-test

# Live check against the API, printing instead of sending.
GITHUB_TOKEN=ghp_... REPO=ricardoparro/MetalDrummerGear \
  node .agents/scripts/watchdog.cjs --dry-run
```
