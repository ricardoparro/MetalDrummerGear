# Runner migration

**Offline rehearsal passed on 12 December 2026.** The production workflow count and last completed runner assignments are in the [project digest](../DIGEST.md). A successful rehearsal counts as zero migrated jobs.

| Stage | What counts as complete | Rehearsal result |
|---|---|---|
| Inventory | Identify scheduled work and recurring checks | Five workflows selected |
| Offline rehearsal | Run the merger against fixture data in isolation | Passed all five cases |
| Private staging | Test an isolated runner with a disposable private project | Pending |
| First production job | Verify a trusted PR merger job and its rollback | Pending |
| Remaining jobs | Verify SEO, editorial approval, day and night implementation | Pending |

## Rehearsal

On a compatible Linux test system with Bubblewrap, Bash, jq and GNU coreutils, run `bash .agents/pr-merger/offline-pilot.sh` from the repository root. The test uses a mock GitHub command in a temporary namespace with no external network, credentials, checkout mounts or Docker socket. The real merger should defer the draft, blocked, pending and failed fixtures and choose only the successful fixture. Never run untrusted branches on a privileged host.

## Next milestone

Use a private staging project with synthetic data to exercise checkout, permission boundaries, logs, artifacts and disposable job cleanup. Simulate an outage and verify that monitoring remains independent. Confirm the owner's private-repository plan, branch protection, Actions budget, Vercel author access and bot-generated PR checks before changing production visibility. Keep public PRs on hosted workers.

Roll out one trusted workflow at a time. Stop dispatch and reconcile pending writes before switching a workflow back to its prior hosted runner. Keep one merger active. Check one complete overnight cycle before increasing capacity. The digest counts self-hosted assignments from the latest completed runs and marks missing evidence as unknown.

## Where to look

[Daily digest](../DIGEST.md) · [Automation overview](loops.md) · [Watchdog](watchdog.md)

The morning and evening Telegram summary reports live catalog counts, estimated guitar growth needed, operational exceptions, gear proposals, traffic, release activity and decisions. The full digest retains the detailed metrics. A workflow success indicates that its job completed. It cannot establish newsletter delivery, publication of a particular change or causality for a search trend.
