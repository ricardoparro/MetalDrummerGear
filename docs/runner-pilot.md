# Runner migration

**The production PR merger moved to Hopper on 12 December 2026.** The production workflow count and last completed runner assignments are in the [project digest](../DIGEST.md). Only production jobs count towards the migration.

| Stage | What counts as complete | Status |
|---|---|---|
| Inventory | Identify scheduled work and recurring checks | Five workflows selected |
| Offline rehearsal | Run the merger against fixture data in isolation | Passed all seven cases |
| Private staging | Test an isolated runner with a disposable private project | Passed, including a real merge of a test PR |
| First production job | Read the production queue and confirm a single active merger | PR merger on Hopper |
| Remaining jobs | Verify SEO, editorial approval, day and night implementation | GitHub-hosted |

## Rehearsal

On a compatible Linux test system with Bubblewrap, Bash, jq and GNU coreutils, run `bash .agents/pr-merger/offline-pilot.sh` from the repository root. The test uses a mock GitHub command in a temporary namespace with no external network, credentials, checkout mounts or Docker socket. The merger should skip the draft, blocked, pending, failed and missing-check fixtures and choose only the successful fixture. Never run untrusted branches on a privileged host.

## What the pilot proved

Each job ran in a new Linux VM with no host home directory, Docker socket or default network route. The runner checked out the private test repository, uploaded a test report and lost all local state at shutdown. A separate observer detected a queued job with no runner, an intentional failure and recovery. A read-only check of the public repository matched the main commit, check count and empty PR queue seen from a second machine.

The first private merge attempt deferred when GitHub returned unknown mergeability. The next attempt merged the synthetic change and removed its temporary branch. The merger now supplies the checked commit to GitHub when merging. A failed queue read fails the job so the watchdog can flag lost access.

## Production and recovery

A private GitHub Actions workflow checks the production PR queue at minutes 07, 22, 37 and 52 UTC each hour. GitHub may delay scheduled jobs. Hopper checks for queued work once a minute and starts a fresh VM for each job. A scheduled pass reads PR data through the GitHub API and runs the trusted merger from the private checkout. Public PR code and CI checks stay on hosted workers. The scripts must match in both repositories. Review and pin updates to the private worker before relying on a changed merger.

The runner App can provision workers in the private control repository. A separate merger App can read checks and update code, issues and pull requests in MetalDrummerGear. An unassigned label named `ops-pr-merger` records only the last production pass result and UTC time. It lets GitHub-hosted monitoring check Hopper without access to the private control repository. Both the digest and watchdog flag a missing or failed signal, or one older than one hour, when they run. If the hosted workflow is active again, monitoring switches back to hosted run data.

For rollback, disable the private workflow, turn off live mode and stop new workers. Reconcile all queued and running jobs, the last merge and any issue or branch updates. Only then enable and dispatch the original hosted `pr-merger.yml`. Verify the next run and the digest. Never enable both writers at once.

Check one complete overnight cycle before moving another workload. Before changing visibility, verify access to the original workflow metadata from the private runner, branch protection, remaining Actions costs, Vercel author access and bot-generated PR checks.

The 24-hour observation completed on 14 December with 97 successful probes and no missed samples. The worker timer remains active. The SEO and editorial comparisons still have read-only access.

Performance, routing and [generated reference checks](https://github.com/ricardoparro/MetalDrummerGear/actions/workflows/check-llms-freshness.yml) run on GitHub-hosted workers for matching Roadie branch pushes. A pull request workflow can exist without a single job. On 14 December this happened on two frontend changes whose performance checks succeeded only after merging. On 15 December a performance check passed on the actual branch while the generated pages still lagged behind. Roadie should regenerate those pages alongside the source change. The merger now requires each applicable check on the exact revision. It defers missing checks unless the full file list, including old paths on renames, proves the filter does not apply. Keep all three sets of path filters in sync and run `node --test tests/merger-gates.test.mjs` after any change.

## Independent metrics check

The manual [metrics rehearsal](https://github.com/ricardoparro/MetalDrummerGear/actions/workflows/metrics-rehearsal.yml) runs only on hosted main under the owner account. It checks the reviewed metrics scripts and dependency lock, fetches fresh GA4 and Search Console reports in a temporary directory, and validates the time window, instrument totals and both discovery lists. Review changes to the scripts or lock before updating the expected hashes.

The final step logs a UTC time and comparison flags. `sameGA4` covers the site audience, `sameGSC` covers site search results and `sameInputs` covers the full instrument section. A change between requests is normal for rolling totals. A missing baseline limits the comparison. A missing or partial refresh fails the job. The rehearsal has no publishing step, recurring schedule, model access or connection to Hopper.

## Synthetic report test

The separate manual [synthetic workflow](https://github.com/ricardoparro/MetalDrummerGear/actions/workflows/metrics-fixture.yml) uses invented numbers for both instruments. It has no checkout, repository permissions or Google access. It archives only the sample for one day. The test checks that a reader can identify one specific hosted run, attempt and revision even when the shared metrics file changes. Never put real analytics, queries or credentials in this public artifact.

The optional recipient field accepts a one-time public certificate for the encrypted rehearsal. The certificate and resulting artifact are public. Keep the private key in the receiving guest. Use a fresh certificate and a new dispatch for each test. The reader verifies the exact hosted run and workflow separately before accepting the decrypted sample. Leave the field empty to run the plain fixture.

## Where to look

[Daily digest](../DIGEST.md) · [Automation overview](loops.md) · [Watchdog](watchdog.md)

The morning and evening Telegram summary reports live catalog counts, estimated guitar growth needed, operational exceptions, gear proposals, traffic, release activity and decisions. The full digest retains the detailed metrics. A workflow success indicates that its job completed. It cannot establish newsletter delivery, publication of a particular change or causality for a search trend.

The delivery section separates open PRs, active implementation requests and paused drummer and band requests. The [editorial policy](../.agents/ceo/PROMPT.md#L67-L85) paused expansion in July. The later exception for researched guitar profiles leaves the drummer and band holds in place. The workers skip held items.
