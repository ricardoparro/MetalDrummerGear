# Runner migration

**Private merger test passed on 12 December 2026.** The production workflow count and last completed runner assignments are in the [project digest](../DIGEST.md). Only production jobs count towards the migration.

| Stage | What counts as complete | Rehearsal result |
|---|---|---|
| Inventory | Identify scheduled work and recurring checks | Five workflows selected |
| Offline rehearsal | Run the merger against fixture data in isolation | Passed all five cases |
| Private staging | Test an isolated runner with a disposable private project | Passed, including a real merge of a test PR |
| First production job | Verify a trusted PR merger job and its rollback | Pending |
| Remaining jobs | Verify SEO, editorial approval, day and night implementation | Pending |

## Rehearsal

On a compatible Linux test system with Bubblewrap, Bash, jq and GNU coreutils, run `bash .agents/pr-merger/offline-pilot.sh` from the repository root. The test uses a mock GitHub command in a temporary namespace with no external network, credentials, checkout mounts or Docker socket. The real merger should defer the draft, blocked, pending and failed fixtures and choose only the successful fixture. Never run untrusted branches on a privileged host.

## What the pilot proved

Each job ran in a new Linux VM with no host home directory, Docker socket or default network route. The runner checked out the private test repository, uploaded a test report and lost all local state at shutdown. A separate observer detected a queued job with no runner, an intentional failure and recovery. A read-only check of the public repository matched the main commit, check count and empty PR queue seen from a second machine.

The first private merge attempt deferred when GitHub returned unknown mergeability. The next attempt merged the synthetic change and removed its temporary branch. The merger now supplies the checked commit to GitHub when merging. A failed queue read fails the job so the watchdog can flag lost access.

## Before the first production job

Keep public pull request checks on hosted workers. Use separate repository-scoped credentials to provision private workers and to run the merger. The private test token cannot operate the production merger. Verify a fresh production queue read and verify the external observer can see the new scheduler. An overnight availability sample alone does not demonstrate a production merge.

Before changing repository visibility, recheck branch protection, remaining Actions costs, Vercel author access and bot-generated PR checks. A private staging pass does not change repository visibility.

Roll out one trusted workflow at a time. Stop dispatch and reconcile pending writes before switching a workflow back to its prior hosted runner. Keep one merger active. Check one complete overnight cycle before increasing capacity. The digest counts self-hosted assignments from the latest completed runs and marks missing evidence as unknown.

## Where to look

[Daily digest](../DIGEST.md) · [Automation overview](loops.md) · [Watchdog](watchdog.md)

The morning and evening Telegram summary reports live catalog counts, estimated guitar growth needed, operational exceptions, gear proposals, traffic, release activity and decisions. The full digest retains the detailed metrics. A workflow success indicates that its job completed. It cannot establish newsletter delivery, publication of a particular change or causality for a search trend.
