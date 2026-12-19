# YouTube gear research

MetalForge documents what a metal musician used on a particular tour, recording
or interview. The [Gear History Editor](../.github/workflows/gear-editor.yml)
runs the same loop for drummers and guitarists. Discovery can find artists
outside our catalog. Only a verified existing profile can receive a proposal.

## Daily operation

The editor starts at 03:35, 09:35 and 15:35 UTC. Its instrument jobs run
serially. Every window has three stages.

1. Claude searches for up to 12 video links per instrument, rotating through
   the catalog, older tours and recent releases. The editor also checks
   [starting videos](../scripts/rundowns/sources.mjs) and publisher feeds.
   It verifies IDs, titles and artist names via YouTube oEmbed. A result
   without a matching profile waits for a weekly recheck. Search results,
   video titles and thumbnails cannot establish equipment use.
2. With capacity available, the editor tries up to two eligible recordings
   per instrument. It stops on the first approved draft or a provider error.
   One fresh Claude session reads timed speech and extracts a dated setup.
   That includes guitar models, tuning, pickups, amps, cabinets, speakers,
   switching and pedals, or drums, cymbals, heads, sticks, pedals and electronics.
   A separate session checks the transcript, the candidate and the existing
   profile, including earlier setups, endorsements and consistency warnings.
   It chooses a matching rig or drum era, or identifies a missing period.
3. The parent script checks names, dates, source IDs, cues, models, prior
   issues, duplicate setups, queue capacity and the current search monitor.
   The first useful draft goes to the existing `[Rig review/slug]` or
   `[Drum review/slug]` queue with `seo-proposal,seo` labels. CEO and Roadie
   independently verify the primary source before implementation. Roadie
   preserves historical entries and canonical URLs and uses normal pull
   requests, tests and release checks. No transcript worker can publish.

The ceilings are **72 search links, 12 recording attempts and six total gear
proposals per day** across both instruments. Discovery runs even when a
queue is held. When search declines or data is stale, only the 09:35 window
can submit proposals, at most one per instrument. An open proposal, including
a hold, blocks another in that instrument. The [existing rotation and
backlog limits](loops.md) apply to all proposals. A window with no useful
video can still run the ordinary gear review. If that review cites a YouTube
video directly, it goes back through the transcript checks.

## Where the speech comes from

The loop uses the first available route below. Gemini is disconnected. Never paste tokens or speech
into a public issue or commit subtitle files.

- **Brave exports.** An operator selects individual captioned videos in Brave.
  The importer verifies each export against its video ID and roster match,
  combines caption lines with equal times and keeps the original start times.
  The hosted runner can receive one private input per instrument. It has no
  access to your browser session and cannot operate Brave on your Mac.
- **Supplied subtitles.** Set `RUNDOWN_CAPTIONS` to a private directory
  containing authorized WebVTT files named `<video-id>.vtt`. This is a local
  option. The hosted runner does not have access to a laptop directory.
- **Publisher podcast.** The default hosted route checks the
  [Premier Guitar](https://feeds.captivate.fm/rig-rundowns/) and
  [Modern Drummer](https://feeds.blubrry.com/feeds/3870550.xml) feeds. Require a matching publisher, artist and embedded or
  explicitly linked video. A few separately verified matches are pinned in
  `sources.mjs`. For an eligible match, the runner installs faster-whisper
  and a pinned multilingual small model on demand. The decoder only reads
  temporary audio from allowlisted publishers. Podcast timestamps are labeled
  separately. Verify against the original video before editing the site.

Coverage depends on search, catalog matches, accessible media and usable
speech. There is no complete index of YouTube. When no route is available,
the source remains pending. Never infer gear from a snippet, infer a live
year from the upload date or use a demo as evidence of actual use. A dated
interview can support an interview entry only. When the evidence conflicts,
check the specific model revision and performance context before making
any correction. Re-listen to the named speaker and verify time codes.

## Controls and monitoring

- The search, extraction and review calls use the primary
  `CLAUDE_CODE_OAUTH_TOKEN` and the existing `METALFORGE_CONTENT_MODEL`
  setting (default `claude-fable-5-2`). Only the scout has WebSearch. The
  transcript sessions receive no tools, shell or GitHub token.
  The CLI starts in a fresh temporary directory each time. The ordinary
  web editor retains its existing fallback. No billing settings change.
  [Enabled Claude usage credits](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)
  can still be spent. Attempt caps do not enforce a dollar limit.
- In **Actions → Gear History Editor**, check the summary for each instrument.
  It shows search availability, coverage, pending transcripts, disputes and
  failures. A passed reader check can still be held at the filing step.
  The normal activity log counts filed proposals and skips. Use merged PRs
  to confirm actual site changes.
- The per-instrument `.agents/seo/*-rundowns.json` files retain public IDs,
  profile slugs, dates, status and a setup fingerprint. Open or unresolved
  items age out after 29 days, proposed items after 365. The issue history
  and site citations remain duplicate checks. Sources with temporary errors
  retry on a later UTC day. Speech is processed in memory and sent to Claude
  for analysis. No raw captions, podcast files or model responses are uploaded
  as artifacts or written into the index. Proposals contain original short
  answers and evidence references.
- To disable all new processing set `METALFORGE_RUNDOWNS=off` in Actions
  variables. The original gear editor continues. No additional cron is needed.

## Reviewing individual Brave exports

Use the browser transcript export on an authorized YouTube watch page. Keep
the timed text file in private temporary storage outside the checkout.
The file must have the YouTube transcript header, video ID, language, caption
type and a start time on each line. Review the titles and IDs before staging.

```sh
node scripts/rundowns/brave.mjs --check drums charlie-benante npWIjH3HraQ "$DRUM_EXPORT"
node scripts/rundowns/brave.mjs --check guitar stephen-carpenter mCjtITqTfgc "$GUITAR_EXPORT"
```

For a hosted check, rerun with `--stage` on the owner’s Mac. This sends
the compressed input by stdin to GitHub's encrypted Actions secrets for
MetalForge. The importer refuses to overwrite an existing slot. Use the
read-only dispatch for immediate results even when proposals are held.

```sh
gh workflow run gear-editor.yml --ref main -f review_brave_only=true
```

The check has read-only repository access. It runs the normal extraction and
review and a separate audit of the profile. A rejected candidate can still
yield a pointer for investigation. The output contains identifiers, decisions,
counts, categories and timestamps only. No proposal is filed or scheduled
by this check. While staged, the regular editor can independently consider
the same input under its ordinary queue and SEO controls.

Clear only the temporary slots you created once the requested review
finishes, then remove the private temporary copies. The importer rejects
inputs 24 hours after staging. Expiry does not delete the GitHub secrets.

```sh
gh secret delete METALFORGE_RUNDOWN_DRUMS --repo ricardoparro/MetalDrummerGear
gh secret delete METALFORGE_RUNDOWN_GUITAR --repo ricardoparro/MetalDrummerGear
```

## Read-only checks

Use Node 22 and Python 3.11. The first command checks public metadata only.
No preview command creates an issue, updates a rotation or edits a profile.

```sh
node scripts/rundowns/preview.mjs
node --test tests/rundowns.test.mjs tests/content-pace.test.mjs tests/guitar.test.mjs
```

With a local authorized subtitle file, check timing and coverage. Use
`--review` instead of `--check` to run both Claude sessions on that source
with an authorized CLI and OAuth environment. Only the decision and source
reference are printed. Account usage applies.

```sh
RUNDOWN_CAPTIONS="$HOME/private/metalforge-captions" node scripts/rundowns/preview.mjs --check drums HvkXWE_LoOg gene-hoglan
```

To test a matched podcast, prepare a private Python virtual environment with
`faster-whisper==1.2.1`, then run the following. The model download is needed
once per environment. No Google or Claude credentials are needed for this check.

```sh
python3 -I scripts/rundowns/transcribe.py --install-model
RUNDOWN_PODCASTS=1 node scripts/rundowns/preview.mjs --check guitar pdJhTsVfFH0 mark-morton
```
