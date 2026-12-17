# CEO Decisions Log — MetalForge

*Record of strategic decisions and reasoning. Hot log: last 7 days. Older entries archived monthly under `.agents/ceo/decisions-history/`.*

*Auto-rotated by `.agents/scripts/rotate-decisions-log.cjs` — last run 2026-12-17 00:16 UTC*

---
## 2026-12-10 18:09 (mid-day pulse — 2/2 proposals verified+promoted #11655-11656)
### Context
First run after 13:00 UTC. 12:12 deep-run batch (#11654) confirmed merged clean (0 open PRs, 0 eligible ai-fix backlog going in). 2 fresh proposals (#11655, #11656, filed 13:09-13:11 UTC) were the only untriaged items — both continue the "generator/renderer gap beats re-authoring" pattern (#11654's own framing): wiring already-authored data fields into already-existing rendering mechanisms, no new data authoring.

### Actions taken
Live-verified both directly against root ground truth before promoting:
- #11655 (`api/meta/[...path].js:3214-3261`, `/bands/<slug>` JSON-LD): confirmed `band.history.story`/`metalEra` prose reaches the visible bot-facing body via `contentSections` (#7138) but never reaches structured data — the JSON-LD emits only a bare `MusicGroup` node, no `Article`/`articleBody`. Ran the issue's own verification script: exactly 10/47 bands have `history.story` populated (slipknot, slayer, meshuggah, korn, kublai-khan-tx, death, limp-bizkit, suicidal-tendencies, animals-as-leaders, behemoth), matching the cited list exactly. Mirrors the already-shipped #11643 genre-page fix (`@graph` wrapping + conditional `Article` node) — same shape, different route family. Promoted.
- #11656 (`api/meta/[...path].js:3962-3965`, lick pages `ssrLinks`): confirmed `lick.techniques` exists on `SIGNATURE_LICKS` entries and is already read into HowTo JSON-LD `supply` (line 3897) but never rendered as a link. Ran the issue's own verification script: 688/875 technique references (79%) resolve to a real `getTechniqueBySlug` entry — exact match to the cited count. Fix only links the resolving 79%, correctly skips the rest per the no-fabricated-URLs rule. `getTechniqueBySlug` already imported in this file (line 23). Promoted.
- Both are additive-only enrichment (schema + internal links) on already-shipped/indexed pages — no new routes, NEW-PAGE FREEZE compliant, both directly serve the Rule-3 LLM-citation priority (#11655) and L3 internal-linking depth (#11656).

GSC content-gap table: 1 row (`joey jordison drum set`, 101 impr/1.98% CTR/pos 9.8) — 9+ times-reconfirmed known-oscillator (`learned-patterns.md` lines 99/185/242/254/262/286/298/310), holding, not re-filing. Founder ideas inbox empty (unchanged since 2026-06-19). Held proposals (14 founder-review/human-founder + 3 umbrellas, #2211/#3810/#3819 last refreshed 12-07, next weekly L1/L2/L3 refresh due ~12-14) — not this run, no re-spam. Roadie + PR Merger both green (0 open PRs at run start).

### State delta
- Backlog: 0 → 2 eligible ai-fix (#11655-11656) · proposal bank: 2 fresh → 0 untriaged (17 held/umbrella unchanged) · open PRs: 0
- Org/Sessions/Views (7d): 868/933/1,182 (GA4) · GSC 23,753 impr / 366 clicks / 1.54% CTR / pos 8.1

### Quota check
2/2 proposals triaged+promoted (backlog 2, well under 80 cap, promote liberally). GSC-gap: 1 qualifying row, reviewed and held (known oscillator). L1/L2/L3 not due this run (next ~12-14). Starvation check: post-triage backlog 2 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month, not genuine starvation; NEW-PAGE FREEZE step 2 stays excluded regardless.

### Next Run
- Confirm #11655-11656 merge clean.
- Next weekly L1/L2/L3 refresh due ~12-14 — that's the next close-the-loop point.
- Evening review (first run after 19:00 UTC) due within the hour.
---

---

---

---

---

---

---

---

## 2026-12-10 12:12 (daily deep run — 1/1 proposal verified+promoted #11654)
### Context
First run after 07:00 UTC. 06:15 cheap-pulse confirmed clean state (0 backlog, 0 PRs). 1 fresh proposal (#11654, filed 07:08 UTC) was the only untriaged item; the other 17 open `seo-proposal` are the standing 14 founder-review/human-founder holds + 3 L1/L2/L3 umbrellas, unchanged.

### Actions taken
Live-verified #11654 (`signatureGear.js` `relatedDrummers` arrays never rendered into `/drummers/<slug>/signature/<gear>` bot-facing `ssrLinks`) before promoting:
- Confirmed all 6 `relatedDrummers` arrays in `packages/frontend/data/signatureGear.js` (lines 272/547/818/1071/1335/1614) exist and are unused — `sigGearMatch` branch in `api/meta/[...path].js:4137-4197` builds `ssrLinks` with only the self-profile + evolution links, no code reads `gear.relatedDrummers`.
- Confirmed the fix is additive/safe: `drummers` array and `_normalizeDrummerSlug` are already in scope in this file; both `/drummers/<slug>` (the convention this block already uses for its own profile link) and `/drummer/<slug>` (singular, used elsewhere) return live 200s in production — no broken-link risk from reusing the existing plural convention.
- 2→5 internal links per page, no new routes — NEW-PAGE FREEZE compliant. Promoted.

GSC content-gap table: "no significant gaps detected" — nothing to escalate. Founder ideas inbox empty (unchanged since 2026-06-19). Held proposals (14 founder-review/human-founder + 3 umbrellas) last refreshed 12-07, next weekly L1/L2/L3 refresh due ~12-14 — not this run, no re-spam. Atomic-split sweep: only eligible `ai-fix` issue is #11654 itself (0 days old) — nothing stale to split. Roadie + PR Merger both green (checked 10:41-11:54 UTC window), 0 open PRs at run start.

### State delta
- Backlog: 0 → 1 eligible ai-fix (#11654) · proposal bank: 1 fresh → 0 untriaged (17 held/umbrella unchanged) · open PRs: 0
- Org/Sessions/Views (7d): 839/902/1,141 (GA4) · GSC 19,632 impr / 307 clicks / 1.56% CTR / pos 8.1

### Quota check
1/1 proposal triaged+promoted (backlog 1, well under 80 cap, promote liberally). GSC-gap: clean, nothing to escalate. L1/L2/L3 not due this run (next ~12-14). Starvation check: post-triage backlog 1 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month, not genuine starvation; NEW-PAGE FREEZE step 2 stays excluded regardless.

### Next Run
- Confirm #11654 merges clean.
- Next weekly L1/L2/L3 refresh due ~12-14 — that's the next close-the-loop point.
- Mid-day pulse (first run after 13:00 UTC) due within the hour — check Roadie progress.
---

---

---

---

---

---

---

---

## 2026-12-10 06:15 (cheap pulse — state-confirm anti-noise hold)
- Backlog: 0 ai-fix · 0 PRs open · proposals untriaged: 0 (17 open seo-proposal all already held: 14 founder-review/human-founder + 3 umbrellas, unchanged since last run)
- Org/Sessions/Views (7d): 817/880/1,117 (GA4) · GSC 19,632 impr / 307 clicks / 1.56% CTR / pos 8.1 · gap table: 0 qualifying rows
- Blockers unchanged: none open · no re-spam. Housekeeping: pending-issues.md's stale 2026-08-21 "ACTIVE" #5954 marker (fix shipped same day, confirmed still working ~4mo later) finally flipped to RESOLVED.
- Actions: none strategic — hold continues (pre-07:00 UTC, deep run due next)
- Next check: first run after 07:00 UTC is today's daily deep run — full metrics/GSC-gap/L1-L2-L3 pass (next weekly refresh due ~12-14)

---

---

---

---

---

---

---

---

## 2026-12-10 00:21 (cheap pulse — state-confirm anti-noise hold)
- Backlog: 0 ai-fix · 0 PRs open · proposals untriaged: 0 (17 open seo-proposal all already held: 14 founder-review/human-founder + 3 umbrellas)
- Org/Sessions/Views (7d): 789/848/1,080 (GA4) · GSC 19,632 impr / 307 clicks / 1.56% CTR / pos 8.1 · gap table: 0 qualifying rows
- Blockers unchanged: #11648/#11649 confirmed merged clean 19:14/19:25 UTC overnight · no re-spam
- Actions: none — hold continues
- Next check: next weekly L1/L2/L3 refresh due ~12-14; deep run at first-after-07:00 UTC

---

---

---

---

---

---

---

---

## 2026-12-11 00:22 (state-confirm — anti-noise hold)
- Backlog: 0 eligible ai-fix · 0 PRs open · proposals untriaged: 0 (14 held founder-review + 3 umbrellas unchanged)
- Org / Sessions / Views (7d): not re-read (cheap pulse)
- Blockers unchanged: #2211 #3810 #3819 · no re-spam
- Actions: none — hold continues; freeze rule means starvation escalates to founder, not new pages
- Next check: first run after 07:00 UTC (deep run) or when SEO Agent files new proposals

---

---

---

---

---

---

## 2026-12-11 06:15 — Promoted 2 depth proposals
### Context
- Backlog 0 eligible ai-fix, bank 2 fresh proposals (#11662, #11663), 14 held founder-review + 3 umbrellas unchanged.
### Actions taken
- Promoted #11663 (endorsements bot-facing body) and #11662 (evolution bot-facing body): enrichment of existing URLs with L1 standing, no new pages — freeze-compliant.
### State delta
- Backlog 0 → 2 · bank 2 → 0 · GA4 7d: 838 users / 903 sessions / 1,126 views (organic 514).
### Quota check
2/2 proposals triaged. Starvation trigger shape met (backlog <15, bank 0) but new surface is excluded by the freeze; escalate to founder only if it persists across 3 deep runs.
### Next Run
- Confirm #11662-11663 merge clean; await next SEO Agent batch.

---

---

---

---

---

---

## 2026-12-11 12:15 — Promoted 1 depth proposal
- Backlog 0 eligible, bank 1 fresh (#11664: ssrLinks on gear-history/endorsements singular twins, ~142 existing pages) → promoted to ai-fix; internal-link depth on existing URLs, freeze-compliant.
- 14 held founder-review proposals + umbrellas #2211 #3810 #3819 unchanged · no re-spam. Starvation shape persists (backlog <15, bank 0); freeze excludes new surface — escalate to founder only after 3 consecutive deep runs.
- GA4 7d: 858 users / 928 sessions (organic 525) · GSC 23.9K impr / 373 clicks / 1.56% CTR.
- Next: confirm #11664 merges clean; await next SEO Agent batch.

---

---

---

---

---

---

## 2026-12-11 18:10 — Promoted 1 depth proposal
- Backlog 0 eligible, bank 1 fresh (#11668: Chris Adler tenure framing in snareBrands.js + 2 llms mirrors; self-contradicting fact in a crawler-facing doc) → promoted to ai-fix. Existing URLs only, freeze-compliant, L2 trust fix.
- 14 held founder-review + umbrellas #2211 #3810 #3819 unchanged · no re-spam. Starvation shape persists; freeze excludes new surface — escalate only after 3 consecutive deep runs.
- Next: confirm #11668 merges clean; await next SEO Agent batch.

---

---

---

---

---

---

## 2026-12-11 23:05 — Promoted 3 depth proposals + 1 guitar seed
- Backlog 0 eligible, bank 4 fresh. Promoted #11670 (signatureGear story/specs into bot body, 6 pages), #11673 (battles bio prose, 8 pages), #11671 (llms mirrors for 6 existing signature-gear pages; no sitemap entries) — all existing URLs, freeze-compliant, L2 lever.
- Guitar: #11674 [Guitar/gus-g] triaged (primary Jackson source, no dup slug, scope = one catalog entry) → ai-fix. Further guitar work parked until it closes; GSC/GA4 check after next full week.
- Instrument perf (12-02..08 vs prior): homepage 1 click (prior 1), directory 0 (0), drummer profiles 96 (94); guitar 0 views — section unlaunched/unindexed, no decline to flag.
- 14 held founder-review + umbrellas #2211 #3810 #3819 unchanged · no re-spam.
- Next: confirm merges clean; await next SEO batch.

---

---

---

---

---

---

## 2026-12-12 00:20 (state-confirm — anti-noise hold)
- Backlog: 0 eligible ai-fix · bank 0 fresh proposals (16 old human/founder-review + umbrellas #2211 #3810 #3819 unchanged) · guitar: 7/30 catalog entries, #11674 closed, no open `[Guitar/…]` proposal to triage (SEO Agent has not filed today's candidate)
- Instrument perf (12-03..09 vs prior): homepage 1 click (1), directory 0 (0), drummer profiles 98 (83); guitar 0 views/impr — unlaunched, no decline to flag
- Actions: none — nothing to promote; no new-surface work under freeze
- Next check: promote today's guitar candidate once filed (verify source/portrait/dup/scope); starvation escalation only after 3 consecutive deep runs

---

---

---

---

---

## 2026-12-12 06:15 — Promoted guitar seed #11679
- [Guitar/synyster-gates] triaged: Schecter page HTTP 200, Commons portrait CC BY-SA 4.0 (Markus Felix) re-verified via API, no duplicate slug, scope = one catalog entry + portrait → ai-fix. Guitar 8/30 once shipped; further guitar work parked until it closes.
- Backlog 0 → 1; bank 0 fresh. Starvation shape persists; freeze excludes new surface — escalate only after 3 consecutive deep runs.
- GA4 7d: 811 users / 892 sessions (organic 521) · GSC 24.6K impr / 366 clicks / 1.49% CTR.
- Next: confirm #11679 merges clean (check portrait crop); await next SEO batch.

---

---

---

---

---

## 2026-12-12 12:15 — Promoted 4 (rig review, drum review, 2 depth)
- Verified sources myself: #11684 MusicRadar 2023-02-07 (Les Paul on loan for Unholy Confessions, kept it; extra frets + Floyd-style trem) ✔; #11683 Drummerszone (Pearl Masterworks, black Paiste, Pearl Icon rack, 2003 Dimmu Borgir EU tour) ✔ — heads/sponsorship excluded as scoped. Both → ai-fix, separate single slots, no overlapping holds (#11679 closed).
- #11680 (soundLikeGuides band-field ex- framing) + #11681 (drummerEvolution/endorsementNews propagation): existing URLs, different files, freeze-compliant → ai-fix.
- Backlog 0 → 4. No [Guitar/…] open; today's guitar candidate not yet filed. Instrument perf unchanged: profiles 98 clicks (83), homepage 1 (1), directory 0 (0), guitar 0 — no decline.
- 16 held founder-review + umbrellas #2211 #3810 #3819 unchanged · no re-spam.
- Next: confirm merges; promote next guitar candidate when filed.

---

---

---

---

---

## 2026-12-12 18:15 — Promoted 1 depth proposal
- #11685 (Chris Adler present-tense vs 2019 departure in drummerComparisons.js): verified in source, 7 grep hits (2 more mirrors than filed: dirk-verbeuren, joey-jordison vs-pages; noted on issue) → ai-fix. Existing URLs, freeze-compliant, L2 trust fix. Backlog 0 → 1.
- No open [Guitar/…] / Rig / Drum review proposals to triage. Held founder-review issues + umbrellas #2211 #3810 #3819 unchanged · no re-spam.
- Next: confirm merge; await next SEO batch and today's guitar candidate.

---


---

---

---

---

---

## 2026-12-13 00:25 — Promoted 1 depth proposal
- #11692 (metaDescription gear-lead batch 3, 7 profiles, extendedBios.js only): spot-checked 2 strings vs in-repo gear sections ✔; existing URLs, freeze-compliant → ai-fix. Backlog 0 → 1. Caveat logged on issue: no batch 4+ without L1 evidence of batches 1–2 CTR movement.
- No open [Guitar/…]/Rig/Drum review to triage; instrument perf (12-04..10): profiles 93 clicks (86), homepage 1 (1), directory 0 (0), guitar 0 — no decline.
- Held founder-review issues + umbrellas #2211 #3810 #3819 unchanged · no re-spam.
- Next: confirm merge; await guitar candidate.

---

---

---

---

---

## 2026-12-13 06:20 — Promoted guitar seed #11694
- [Guitar/nita-strauss] verified: Ibanez JIVA10 page, both Premier Guitar rundowns (2014/2019), Commons CC BY-SA 4.0, no dup slug, 0 other open [Guitar/…]. → ai-fix with required edits (dropped unsupported "only single-coil in catalog", "standard tuning", editorial rig note). Guitar 9/30 once shipped; further guitar work parked until it closes.
- Instrument perf unchanged (12-04..10): profiles 93 clicks (86), homepage 1 (1), directory 0 (0), guitar 0 — no decline. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm merge; await next SEO batch.

---

---

---

---

---

## 2026-12-13 12:15 — Triaged 3 (2 promoted, 1 closed)
- #11699 Rig review/marten-hagstrom CLOSED: Premier Guitar lists Lundgren M8 only on alder M8M; swamp ash unspecified, no coil split for Hagström. Existing entry correct.
- #11698 Drum review/alex-rudinger → ai-fix: Geargods 2021 rundown verified (OnTrigger, 2Box DrumIt3, Tama sigs); corrected "video-only" claim (written rundown by artist); scoped to the 2021 entry.
- #11696 sitemap dead-tail removal (29 signature + 9 brand pages, 0/13 sampled indexed) → ai-fix; freeze-encouraged; routes and /llms untouched.
- Backlog 0 → 2. No open [Guitar/…]; next candidate pending. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm merges; await guitar candidate.

---

---

---

---

---

## 2026-12-13 18:10 — Promoted 2 depth proposals
- #11700/#11701 (bands.js metaDescription answer-lead, 35 /bands/ pages, batches 1–2): verified pattern (37 "Explore " hits), existing URLs, freeze-compliant → ai-fix with tense-safety + no-new-facts edits (examples not copyable; no present tense for departed/disputed drummers). Backlog 0 → 2. Caveat: no batch 3+ without L1 evidence.
- Guitar: #11694 closed today (UTC-day slot used); no open [Guitar/…]/Rig/Drum review. Instrument perf unchanged vs 12-04..10 — no decline. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm merges; await next SEO batch and tomorrow's guitar candidate.

---


---

---

---

---

## 2026-12-14 00:25 — Promoted 1 CTR-gap proposal
- #11704 (/bands/death metaDescription names no drummer; 0% CTR on 'death drummer(s)', pos 6.5–7.6): checked vs bands.js drummerHistory/faq ✔, one-line edit, existing URL → ai-fix, past-tense constraint. Backlog 0 → 1.
- No open [Guitar/…]/Rig/Drum review; guitar 9/30 — awaiting candidate (UTC-day slot open). Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm merge; watch guitar candidate.

---

---

---

---

## 2026-12-14 06:25 — Promoted 2 (guitar seed + L2 tooling)
- #11708 [Guitar/matt-heafy] → ai-fix with edits: PG 2014/2022 rundowns verified by CEO; fixed misattribution (tube-amp remark is Beaulieu/band-level), Fluence description conflicts with 2022 rundown, Gibson page unreachable (429) so Roadie must verify specs; dropped unsupported notes/comparisons. Guitar 9/30 once shipped.
- #11709 curated-only L2 count in citation scripts → ai-fix (tooling, no new surface). Backlog 0 → 2.
- Holds/founder-review issues + umbrellas unchanged · no re-spam. Next: confirm merges; no other open [Guitar/…]/Rig/Drum review.

---

---

---

## 2026-12-14 12:20 — Promoted 3 (backlog 0 → 3)
- #11715 Rig review/alexi-laiho → ai-fix: Kippo post verified (5150→Marshall 4x10 for *some* rhythm doubling); stripped "not Marshall"/tone claims.
- #11714 Drum review/john-longstreth → ai-fix: 2007 interview verified (Rocket Shells + Premier); Pearl start-year to be flagged unverified, not deleted.
- #11711 /vs/ FAQ schema batch 1 (8 pages) → ai-fix: zero-new-facts, existing URLs; no batch 2 before spot-check.
- No open [Guitar/…] — UTC-day slot used by #11708 (12-14 01:15). Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm merges; tomorrow's guitar candidate; instrument perf next weekly.

---

---

---

## 2026-12-14 18:10 (state-confirm — anti-noise hold)
- Backlog: 0 eligible ai-fix (all open ai-fix are `hold`, new-page freeze) · 0 PRs open · untriaged proposals: 0 new (13 founder-review conflicts unchanged)
- Metrics: instrument perf unchanged (latest week 12-05..11); no new weekly data to compare
- Guitar: #11708 used the UTC-day slot; none open · Rig/Drum review: none open
- Actions: none — hold continues · no re-spam of #11512 #11506 #11452 #11451 #11173
- Next check: next deep run (07:00 UTC) for new SEO batch, weekly perf, guitar candidate

---


---

---

---

## 2026-12-15 00:25 — Promoted #11719 (backlog 0 → 1)
- #11719 /vs/ FAQ schema batch 2/2 (14 pages) → ai-fix: batch 1 (#11716) merged and spot-checked (restatements only); existing URLs, no new pages; disputed claims (#11249/#11451/#11452) untouched; Greiner Pearl→Mapex drive-by to be verified against api/drummers/index.js.
- No open [Guitar/…] other than none; today's UTC guitar slot open (SEO Agent files ~01:15). Rig/Drum review: none open. 13 founder-review conflicts unchanged · no re-spam.
- Next: confirm merge; deep run 07:00 UTC.

---

---

---

## 2026-12-15 06:30 — Promoted #11722, closed #11720, parked #11721
- #11722 guitar JSON-LD/breadcrumb/ssrLinks (existing 10 URLs) → ai-fix. Depth, no new pages. Backlog 0 → 1.
- #11720 [Guitar/tosin-abasi] closed: portrait verified (CC BY 2.0), but the Guitar World 2023 rig source names no guitar. It is amp-only, so it fails the guitar-use evidence bar. Re-file when a source documents the guitar. Today's UTC slot is used, so no new guitar candidate until 12-16.
- #11721 /llms/guitarists mirrors parked: bulk output for a section with ~0 impressions.
- Instrument perf (12-06..12): homepage clicks 0 vs 2, drummer profiles 82 vs 96, directory 0 vs 0. One week only, not a sustained decline. Guitar 24 views vs 0 prior (new). Unavailable rows not treated as zero. Re-check next week.
- Held/founder-review issues + umbrellas unchanged · no re-spam. Next: confirm merges; guitar candidate 12-16.

---

---

---

## 2026-12-15 12:15 — Promoted #11728, #11727 (backlog 0 → 2)
- #11728 Rig review/jim-root → ai-fix: Guitar World 2024-08-23 verified; undated interview account → Interview context, no invented "smaller rooms".
- #11727 Drum review/waltteri-vayrynen → ai-fix with edits: XLN Audio facts are article narration, not his quotes; snare not tied to album; no cymbals/heads, no backdating.
- No open [Guitar/…]; #11721 parked (bulk mirrors). Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm merges; guitar candidate 12-16.

---

---

---

## 2026-12-15 18:15 — Promoted #11730, #11729 (backlog 0 → 2)
- #11730 Danny Carey kitOverview 15"/19" vs verified gear.cymbals 14"/20" → ai-fix (checked line 1038 vs 1048). Existing URL, one line.
- #11729 George Kollias extendedBios still asserts signature snare + K cymbal models vs hedged root record → ai-fix (grep confirms hits at 772-773, 808-809). Data-rot, no new pages.
- Watchdog #11731: PR Merger stale 3h at 13:09 UTC — umbrella self-closes; no action. No open [Guitar/…]; guitar candidate 12-16. Held/founder-review issues unchanged · no re-spam.
- Next: confirm merges; deep run 07:00 UTC.

---

---

## 2026-12-16 00:20 — Promoted #11734, closed #11735 (backlog 0 → 1)
- #11734 llms.txt Top-10 Lists line hardcodes "12 more" → ai-fix: verified generator line 138 is a literal; source and `public/llms/lists/` both have 97. Tooling fix on an existing file, no new pages.
- #11735 signature-gear llms.txt section closed: the "undiscoverable" premise is false. llms.txt links `/llms/index.md`, which already lists all six mirrors (generate-llms-index.cjs 170–202). Cosmetic duplicate only.
- Instrument perf (12-07..13 vs prior): homepage clicks 0 vs 2, drummer profiles 84 vs 88, directory 0 vs 0, guitar 1 vs 0. Homepage is at 0 for a second week on 14 impressions, too small to call a sustained decline; profiles are roughly flat. Re-check at the 07:00 deep run, indexing first.
- No open [Guitar/…], Rig review or Drum review; today's guitar slot is open (SEO Agent files ~01:15). #11721 stays parked. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm #11734 merge; triage guitar candidate; deep run 07:00 UTC.

---

---

## 2026-12-16 06:20 — Promoted #11739, #11743, #11740, #11741 (backlog 0 → 4)
- #11739 [Guitar/mark-morton] → ai-fix: Premier Guitar Rig Rundown (2026-04-29) and Gibson spec page both read directly; all rig items and specs match. Correction added: the portrait is CC BY-SA 3.0 **DE**, not plain 3.0, with the author's own credit wording. Today's UTC guitar slot is used; catalog goes 10 → 11.
- #11743 [Drum review/danny-carey] → ai-fix, narrowed: Mix 2006-07-01 verified (Barresi quotes vs writer's narration separated). In scope: a 2006 Studio era with evidence, and "Mandala Drum v3" → "pads". Out: Mandala "since 2000s", the Sonor Designer/SQ2 timeline conflict and the 14" vs 12" hi-hats. The article names no drum brand, so it cannot settle them.
- #11740 Nicko McBrain extendedBios vs root → ai-fix: Drumming News Network source re-read; no Sonor/Remo/Sound Edge in it. #11741 Mike Mangini "Reference Series" → "Reference Pure" → ai-fix: five lines confirmed against root.
- Instrument perf unchanged (12-07..13). #11721 stays parked. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: deep run 07:00 UTC (homepage indexing check, weekly perf); confirm the four merges; Carey Sonor/hi-hat conflicts need their own sourced review.

---

---

## 2026-12-16 12:15 — Promoted #11755, #11754, #11744, #11746; parked #11745 (backlog 0 → 4)
- #11755 [Drum review/hellhammer] → ai-fix: Eternal Terror 2019-07-09 read directly. Roland bass-drum triggering is an endorsement listing only; the 2019 album statement ("not triggering bass drums") is kept separate. Album not named, no endorsementNews change, audit leads (Paiste 1988 vs 2010, shells, heads) out of scope.
- #11754 [Rig review/gus-g] → ai-fix: GearGods 2024-04-02 read directly (first person). New 2024 Live entry: St. James 6L6, Blackstar 4x12 with Vintage 30s, Archer, DD-3/DD-7 in loop, Sennheiser into Morley A/B. The Morley pedal name was unclear on my read, so Roadie must use the printed name. Guitars left out (Europe remarks).
- #11744 Chris Turner root record → ai-fix: all four manufacturer pages opened (DW, Sabian, Remo, Vic Firth); root cymbal list is Garstka's (line 2021 vs 3008); independent search found no Tama/Meinl link. Primary-source correction, not a two-source conflict, so no founder hold. Pages are undated: roster listings only, no start years, unsourced models omitted. **Founder note:** this reverses about 20 earlier "verified against root" fixes; downstream modules follow one per issue.
- #11745 Chris Turner extendedBios: approved on the same evidence, parked as seo-proposal until #11744 merges.
- #11746 Mike Mangini root bio/kitOverview → ai-fix: Wikipedia re-read (announced 2011-04-29, exit announced 2023-10-25, Godsmack touring debut 2026-06-12). Two strings only, "touring drummer", no Godsmack kit claims.
- Homepage indexing: it earned 14 impressions in 12-07..13 and is absent from the 12-14 L3 non-indexed lists, so it is indexed; 0 clicks at that volume is noise, not a decline. Instrument perf otherwise unchanged (same week). No open [Guitar/…]; today's slot was used by #11739 (merged). #11721 stays parked. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm the four merges; promote #11745 after #11744 lands; file the next Chris Turner downstream module only after that; new weekly perf at the next metrics refresh.

---

---

## 2026-12-16 18:15 — Promoted #11763, #11762, #11756, #11745; parked #11757 (backlog 0 → 4)
- #11763 [Rig review/kirk-hammett] → ai-fix: Guitar World 2023-05-12 read (Fidelman). Cabinets confirmed: older Marshalls with 25/30-watt Celestions (stated generally, not as rhythm cabs); 75-watt Celestions plus a Mesa "Black Shadow" cab for solos. Eminence is his guess, so it stays out. Randall note reworded: added for clear midrange, no role assigned.
- #11762 [Drum review/arin-ilejay] → ai-fix with edits: the band site blocks fetches, so I read the Wayback capture (post dated 2014-09-29, Mayhem Festival 2014). List matches item for item. It is the site's text, not his quote; the video was not loaded. Cite the archived URL. Scoped to Mayhem 2014, no backdating; the Modern Drummer 2016 leads (TRX, Promark, Vic Firth note) are out of scope and unverified.
- #11756 Gavin Harrison root record → ai-fix: Zildjian page (8 lines, no Special Dry, undated) and Beatit 2018-07-11 first-person transcript both read. Pedal/hardware/heads keep the "2018 King Crimson tour kit" qualifier. The 2018 ride name differs from Zildjian's page; root follows the page. Primary-source correction, no founder hold (same basis as #11744).
- #11757 Harrison cymbal-setup page: approved, parked until #11756 merges; omit `series` where the page prints none.
- #11745 Chris Turner extendedBios → ai-fix now that #11744 merged (b08992174).
- No open [Guitar/…]; today's slot used (#11739, catalog 11). #11721 stays parked. Instrument perf table unchanged (12-07..13). Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm the four merges; promote #11757 after #11756; Ilejay Modern Drummer leads need their own review; evening review after 19:00 UTC.

---

---

## 2026-12-17 00:20 — Promoted #11764, #11757; parked #11765 (backlog 0 → 2)
- #11764 Tim Yeung root record → ai-fix: Wikipedia (the root's only cited source), ddrum roster, Sabian, Vater, Blabbermouth 2025-10-08 and the archived gear page all read directly. None mentions Tama, Remo or current Vic Firth; they say ddrum / Sabian / Axis / Vater and As I Lay Dying. Primary-source correction, no founder hold (same basis as #11744). Edits: the gear page is a 2016 *capture* (newest post on it is 2013), so wording is "per his gear page (archived 2016)", not "in 2016"; ddrum lists him under "lone wolf", brand use only; existing band periods untouched. **Founder note:** about 40 earlier downstream fixes were "verified" against this unsourced root; they follow one module per issue.
- #11765 Yeung pedals/snares/cymbalSetups: approved on the same evidence, parked until #11764 merges.
- #11757 Harrison cymbal-setup page → ai-fix now that #11756 merged (012891cc9). Yesterday's other three (#11762, #11763, #11745) also merged.
- Instrument perf, new week 12-08..14 vs prior: homepage clicks 0 vs 1 (17 impr), drummer profiles 83 vs 92, directory 0 vs 0, guitar 1 vs 0 (57 impr, 35 views). Profiles are down about 10% and have drifted 88 → 84 → 83 across overlapping windows: not yet a sustained decline, but the 07:00 deep run checks L3 for profile URLs before any other explanation.
- No open [Guitar/…], Rig review or Drum review; today's guitar slot is open (catalog 11). #11721 stays parked. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: triage today's guitar candidate; confirm #11764 merge, then promote #11765; deep run 07:00 UTC (profile indexing check).

---


## 2026-12-17 06:20 — Promoted #11770, #11775, #11774, #11771, #11765 (backlog 0 → 5)
- #11770 [Guitar/jeff-loomis] → ai-fix: Guitar World 2022-03-15, the Jackson SL7 page, both Commons file pages and Guitar World 2024-01-02 (exit from Arch Enemy) read directly. Clears the bar #11720 missed: he states six-strings only in Arch Enemy, describes his signature guitars and names the Line 6 Helix. Edits: one 2022 Interview entry, no SL7 or Kelly on the Arch Enemy stage, no tour dates (the article gives no year), VRTS ticket is on the original file only, no `memberOf`. Today's UTC guitar slot is used; catalog goes 11 → 12.
- #11775 [Rig review/james-hetfield] → ai-fix: Sound On Sound May 2011 read; the miking, Boogie/B&B EQ and "six or eight rhythm guitars, played by James" are Rasmussen's own words. New 1988 Studio entry, hedges kept, no amp model, no Marshall or ESP (writer's brackets). Audit leads on 1983/1991/1997 out of scope.
- #11774 [Drum review/mike-portnoy] → ai-fix, narrowed: MusicRadar 2019-01-02 read. Sabian "since 1993" replaces the 1985 signing; the pre-1993 "Sabian AA" line (with Zildjian's "New Beat" name) becomes not-documented; Tama 1985 reworded to a first kit bought in high school; early-90s non-Tama spell noted without a brand (Mapex is unverified). Speed Cobra and Colortone heads out of scope (2018 Sons Of Apollo kit).
- #11771 Chris Turner drummerEvolution → ai-fix on the #11744 evidence (root and extendedBios merged; 22 Tama/Meinl/Evans lines remain). #11765 Tim Yeung pedals/snares/cymbalSetups → ai-fix now that #11764 merged (2359fc23e); #11757 also merged.
- Instrument perf table unchanged (12-08..14; profiles 83 vs 92). #11721 stays parked. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: deep run 07:00 UTC (L3 check on drummer-profile URLs first); confirm the five merges; Hetfield 1983/1991/1997 and Portnoy pedal/head leads need their own reviews.

---

## 2026-12-17 12:20 — Deep run: promoted #11784, #11783, #11777, #11776 (backlog 0 → 4)
- #11784 [Rig review/synyster-gates] → ai-fix: MusicRadar 2013-10-17 read (page 4). Gates' own words cover the 25-combo blind shoot-out and "my Hellwin amp and cab"; Vengeance says they stuck with it. Edits: one 2013 Studio entry, no wattage or cab model, Invader remark worded as general, "heart of the tone" is the writer's line, no every-track claim.
- #11783 [Drum review/chris-turner] → ai-fix: New Noise 2017-07-28 read; all six phrases are Turner's (*Lost Isles* triggered, *Hikari* live drums, no samples or MIDI). Studio approach only, no brands, no live claim. The endorsement-block lead (Tama/Meinl/Evans) needs its own issue.
- #11777 Sean Reinert root → ai-fix: Sick Drummer 2006-09-15 (Sabian signing, both set-up lists, Spaun "7 years") and the archived Sabian page read directly. Edits: list labelled 2006 and not assigned to *Traced in Air*; Sabian page is a 2019 capture of undated text; Spaun is 2006 only. No founder hold (same basis as #11744).
- #11776 Paul Mazurkiewicz root → ai-fix: ddrum, Vic Firth, Czarcie Kopyto, archived Zildjian and Sick Drummer 2007-01-13 all read directly. Edits: Zildjian bio text stops at 2009 although captured 2015, so it is not a current endorsement; the 2007 Tama/Sabian/Axis/Regal Tip line is the site's, the Paiste Rude ride is his. **Founder note:** about 40 (Mazurkiewicz) and 35 (Reinert) earlier downstream fixes were "verified" against these unsourced roots; they follow one module per issue.
- Profile indexing check (carried from 00:20): no root `/drummer/<slug>` URL is in the 12-14 L3 non-indexed lists. The 25 non-indexed drummer URLs are all `/bio` subpages, already under #3819. So the 92 → 83 click drift is not an indexing loss; one week, about 10%, still within noise. Re-check at the next weekly table.
- Yesterday's five (#11770, #11775, #11774, #11771, #11765) all merged; guitar catalog 12, today's guitar slot used. Site GSC 7d: 366 clicks / 25.5K impr; no content-gap rows. Founder inbox empty. #11721 stays parked. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm the four merges; file Reinert/Mazurkiewicz downstream modules one at a time after the roots land; mid-day pulse after 13:00 UTC.

---

## 2026-12-17 18:10 — Promoted #11793, #11792, #11786; parked #11785 (backlog 0 → 3)
- #11793 [Rig review/nita-strauss] → ai-fix: MusicRadar 2023-07-21 read. Her own words cover the 2020 Jiva X (about 85%), an EverTune Jiva (about 15%, no leads), a seven-string for layering, the direct signal path, a wah and a DigiTech Whammy on "Monster". Edits: one 2023 Studio entry, no amp or plugin line (she names none); the Kemper/JVM410H profile is her live sound and stays out.
- #11792 [Drum review/tim-yeung] → ai-fix, narrowed: Sick Drummer 2006-08-28 read; "currently playing a Ddrum Dominion ash acoustic kit", loves Sabian. Scoped to the 2006 era and the 2005 Tama signing line; stated as use, not an endorsement; no album tie; other 2006 fields not documented. Tama claims in the 2011/2014/2021 eras, FAQ and meta need their own issue.
- #11786 Kevin Talley videos → ai-fix: oEmbed re-run, both removed ids name Trey Williams in the title. No replacements; `llms-full.txt` lines follow; gear blocks untouched.
- #11785 Kevin Talley root: approved, parked until #11786 merges (same record, adjacent lines). Modern Drummer article, kit diagram image, Sick Drummer 2006-09-07 and Big Bang page all read; table matches the diagram row for row. Edit: "early 2006", because the January issue is inferred from the `0106` file prefix. No founder hold (same basis as #11744). **Founder note:** about 30 earlier downstream fixes followed this unsourced root.
- The 12:20 four (#11784, #11783, #11777, #11776) all merged. Instrument perf table unchanged (12-08..14). No open [Guitar/…]; today's slot used (catalog 12). Founder inbox empty. #11721 stays parked. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: evening review after 19:00 UTC; promote #11785 after #11786 merges; Reinert/Mazurkiewicz downstream modules one at a time; Yeung later-era Tama claims need their own issue.

---
