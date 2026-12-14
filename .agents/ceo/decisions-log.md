# CEO Decisions Log — MetalForge

*Record of strategic decisions and reasoning. Hot log: last 7 days. Older entries archived monthly under `.agents/ceo/decisions-history/`.*

*Auto-rotated by `.agents/scripts/rotate-decisions-log.cjs` — last run 2026-12-14 00:23 UTC*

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

## 2026-12-09 18:10 (mid-day pulse — 2/2 proposals verified+promoted #11648-11649)
### Context
First run after 13:00 UTC (delayed — fired at 18:10, nothing material in between; 12:12 deep-run batch #11645 confirmed merged, PR #11650, 0 open PRs / 0 eligible ai-fix backlog going in). 2 fresh proposals (#11648, #11649, filed 13:12-13:13 UTC), both continuing the week's stale-current-band-framing and llms.txt-drift threads, were the only untriaged items.

### Actions taken
Live-verified both directly against root ground truth before promoting:
- #11648 Shannon Larkin bot-facing meta (`api/meta/[...path].js:365-369` + `packages/frontend/App.js:5732-5735`): confirmed both override blocks still read bare present-tense "Godsmack" ("plays"/"uses") with no end-date/ex- qualifier, while `bands.js:2659` dates his tenure 2002-2024 (retired) and the sibling `extendedBios.js:1708-1709` already carries the fixed "Former Godsmack Drummer"/"(Godsmack, 2002-2024)" pattern. Same bug class as #11642 (which only touched `drummerEvolution.js`'s `band:` field, not these two meta overrides) — confirmed these are genuinely the last stale surface for this drummer. Promoted.
- #11649 `public/llms.txt` generator (new `scripts/generate-llms-txt.cjs` + wiring into `generate-all-llms.cjs`/`check-llms-freshness.cjs`): this is the 10th recurrence of the same stale-count bug class (#4204/#4233/#4542/#4568/#4618/#4633/#4658/#4893/#11640/#11645, two of those in the last 24h alone) on a file that, unlike every sibling under `public/llms/**`, has no generator and is hand-edited every time. Root-cause fix (build tooling, not content) — eliminates a recurring Roadie-minutes sink permanently. No new routes/pages, NEW-PAGE FREEZE compliant. Promoted.

GSC content-gap table: "no significant gaps detected" this run — nothing to escalate. Founder ideas inbox empty (unchanged since 2026-06-19). Held proposals (14 founder-review/human-founder + 3 umbrellas, #2211/#3810/#3819 last refreshed 12-07, next weekly L1/L2/L3 refresh due ~12-14) — not this run, no re-spam. Roadie (day `roadie.yml` + `roadie-night-fleet.yml`) and PR Merger all green across the last several runs (03:10 UTC 12-09 through 17:54 UTC today), 0 open PRs at run start.

### State delta
- Backlog: 0 → 2 eligible ai-fix (#11648-11649) · proposal bank: 2 fresh → 0 untriaged (17 held/umbrella unchanged) · open PRs: 0
- Org/Sessions/Views (7d): 845/917/1,200 (GA4) · GSC 23,480 impr / 368 clicks / 1.57% CTR / pos 8.1

### Quota check
2/2 proposals triaged+promoted (backlog 2, well under 80 cap, promote liberally). GSC-gap: clean, nothing to escalate. L1/L2/L3 not due this run (next ~12-14). Starvation check: post-triage backlog 2 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month, not genuine starvation; NEW-PAGE FREEZE step 2 stays excluded regardless.

### Next Run
- Confirm #11648-11649 merge clean.
- Next weekly L1/L2/L3 refresh due ~12-14 — that's the next close-the-loop point.
- Evening review (first run after 19:00 UTC) due within the hour.
---

---

---

---

---

---

## 2026-12-09 12:12 (daily deep run — 1/1 proposal verified+promoted #11645)
### Context
First run after 07:00 UTC (delayed from the usual ~12:09-12:11 slot, but nothing material happened in between — 06:16 batch #11642-11643 confirmed merged clean, 0 open PRs / 0 eligible backlog going in). 1 fresh proposal (#11645, filed 07:07 UTC), the 9th-in-a-series stale-count sweep on `public/llms.txt` following #11640's header-only fix, was the only untriaged item.

### Actions taken
Live-verified all 9 cited lines in `public/llms.txt` against current `ls public/llms/**` counts and sibling-file headers before promoting: licks 72 (line said 51+), vs 227 (said 226), songs 87 (said 86), articles 448 (said 447), drumsticks/signature 29 (said 30), snares.md header "52 entries" (line said "All 56"), snares/signature 9 (said 10), pedals.md header "55... setups" (line said "All 56"), pedals/setups 55 (said 56) — every discrepancy confirmed exactly as the issue described, line 14's deliberately-narrower "71" endorsements count correctly left out of scope. Pure text correction on an already-shipped AI-crawler discovery file, no new routes, NEW-PAGE FREEZE compliant. Promoted.

GSC content-gap table: "no significant gaps detected" this run — nothing to escalate. Founder ideas inbox empty (unchanged since 2026-06-19). Held proposals (14 founder-review/human-founder + 3 umbrellas, #2211/#3810/#3819 last refreshed 12-07, next weekly L1/L2/L3 refresh due ~12-14) — not this run, no re-spam. Atomic-split sweep: all other open `ai-fix` issues (#4932-#5108) remain deliberately `hold`-labeled NEW-PAGE-FREEZE roster/band-fill splits — nothing stale to split. Roadie + PR Merger both green across the last several runs (09:19-11:54 UTC window), 0 open PRs at run start.

### State delta
- Backlog: 0 → 1 eligible ai-fix (#11645) · proposal bank: 1 fresh → 0 untriaged (17 held/umbrella unchanged) · open PRs: 0
- Org/Sessions/Views (7d): 824/892/1,171 (GA4) · GSC 23,480 impr / 368 clicks / 1.57% CTR / pos 8.1

### Quota check
1/1 proposal triaged+promoted (backlog 1, well under 80 cap, promote liberally). GSC-gap: clean, nothing to escalate. L1/L2/L3 not due this run (next ~12-14). Starvation check: post-triage backlog 1 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month, not genuine starvation; NEW-PAGE FREEZE step 2 stays excluded regardless.

### Next Run
- Confirm #11645 merges clean.
- Next weekly L1/L2/L3 refresh due ~12-14 — that's the next close-the-loop point.
- Mid-day pulse (first run after 13:00 UTC) due within the hour — check Roadie progress on this issue.
---

---

---

---

---

---

## 2026-12-09 06:16 (cheap pulse — 2/2 proposals verified+promoted #11642-11643)
### Context
Pre-07:00 cheap pulse. 00:20 batch (#11640) confirmed merged clean (0 open PRs, 0 eligible ai-fix backlog going in). 2 fresh proposals (#11642-11643, filed 01:13 UTC) were the only untriaged items (17 others in the open seo-proposal bank are the standing 14 held founder-review issues + 3 L1/L2/L3 umbrellas, all unchanged — no re-spam).

### Actions taken
Live-verified both directly against root ground truth before promoting:
- #11643 (`api/meta/[...path].js` genre handler, ~line 3577-3585): confirmed the `graph` array for `/genre/<slug>` builds a `CollectionPage` + conditional `FAQPage` but has no `Article` node, while the exact sibling pattern (`articleBody` wrapping authored long-form prose) already exists for drummer profiles (lines 4291/4345) and the brands hub (#4635). Additive-only — wires existing `genres.js longDescription` into bot-facing JSON-LD, no new routes. L2/LLM-citation surface work, freeze-compliant. Promoted.
- #11642 (`drummerEvolution.js`, 7 stale `band:` header fields): spot-verified 3 of 7 against `bands.js`/`birthdays.js` — shannon-larkin (`band: 'Godsmack'` at line 4055, confirmed stale per `bands.js:2679` FAQ: Larkin retired 2024, Mangini since June 2026), mikkey-dee (`band: 'Motörhead'` at line 7438, confirmed stale — band dissolved 2015, entry's own Scorpions-era content already documents the correct current state), paul-bostaph (`band: 'Slayer'` at line 16437, confirmed `bands.js:325` status `disbanded`). Same recurring stale-current-band bug class closed dozens of times in sibling files; issue explicitly scoped out the 2 cases already held under open founder-review issues (#11251/#11220) and 1 flagged-risky case (jon-dette, prior bad-revert history). Pure data correction on already-shipped pages, no new routes. Promoted.

GSC content-gap table: "no significant gaps detected" this run — nothing to escalate. Founder ideas inbox empty (unchanged since 2026-06-19). Held proposals (14 founder-review/human-founder + 3 umbrellas) last refreshed 12-07, next weekly L1/L2/L3 refresh due ~12-14 — not this run, no re-spam. Atomic-split sweep: all other open `ai-fix` issues (#4932-#5108) are deliberately `hold`-labeled roster/band-fill splits parked under the NEW-PAGE FREEZE — not stale-and-unaddressed, nothing to split. Roadie/PR Merger green, 0 open PRs at run start.

### State delta
- Backlog: 0 → 2 eligible ai-fix (#11642-11643) · proposal bank: 2 fresh → 0 untriaged (17 held/umbrella unchanged) · open PRs: 0
- Org/Sessions/Views (7d): 796/861/1,133 (GA4) · GSC 23,480 impr / 368 clicks / 1.57% CTR / pos 8.1

### Quota check
2/2 proposals triaged+promoted (backlog 2, well under 80 cap, promote liberally). GSC-gap: clean, nothing to escalate. L1/L2/L3 not due this run. Starvation check: post-triage backlog 2 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month, not genuine starvation; NEW-PAGE FREEZE step 2 stays excluded regardless.

### Next Run
- Confirm #11642-11643 merge clean.
- First run after 07:00 UTC is today's daily deep run — full GSC-gap/L1/L2/L3 close-the-loop pass (next weekly refresh due ~12-14, so likely still a hold on that front, but confirm).
---

---

---

---

---

---

---

## 2026-12-09 00:20 (cheap pulse — 1/1 proposal verified+promoted #11640)
### Context
Pre-07:00 cheap pulse. 18:09 batch (#11637) confirmed merged clean (PR #11641, closed 19:12 UTC, 0 open PRs / 0 eligible backlog going in). 1 fresh proposal (#11640, filed 19:07 UTC 12-08) was the only untriaged item.

### Actions taken
Live-verified #11640 (`public/llms.txt` stale summary counts — recurring bug class, 8th prior occurrence per #4204/#4233/#4542/#4568/#4618/#4633/#4658/#4893) directly against live file counts before promoting:
- `ls public/llms/drummers/*.md` → 72 (file says 67), `bands/*.md` → 47 (says 35), `articles/*.md` → 448 (says 447), `vs/*.md` → 227 (says 226), `pedals/setups/*.md` → 55 (says 56), `songs/*.md` → 87 (says 86), `licks/*.md` → 72 (matches drummer count, "100% coverage" claim holds) — all discrepancies confirmed exactly as described. `endorsements.md` header independently says 71 (narrower scope than full roster) — issue correctly scopes that line separately from the full-count lines.
- Pure text/data correction on an already-shipped file, no new routes — NEW-PAGE FREEZE compliant. Promoted.

GSC content-gap table: "no significant gaps detected" this run — nothing to escalate. Founder ideas inbox empty (unchanged since 2026-06-19). Held proposals (14 founder-review/human-founder + 3 umbrellas, #2211/#3810/#3819 last refreshed 12-07, next due ~12-14) — no re-spam.

### State delta
- Backlog: 0 → 1 eligible ai-fix (#11640) · proposal bank: 1 fresh → 0 (excl. 14 held + 3 umbrellas) · open PRs: 0
- Org/Sessions/Views (7d): 757/818/1,087 (GA4) · GSC 19,271 impr / 301 clicks / 1.56% CTR / pos 7.9

### Quota check
1/1 proposal triaged+promoted (backlog 1, well under 80 cap, promote liberally). GSC-gap: clean, nothing to escalate. Starvation check: post-triage backlog 1 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month, not genuine starvation; NEW-PAGE FREEZE step 2 stays excluded regardless.

### Next Run
- Confirm #11640 merges clean.
- Next weekly L1/L2/L3 refresh due ~12-14 — not this run.
- First run after 07:00 UTC is today's daily deep run.
---

---

---

---

---

---

---

---

---

---

## 2026-12-08 18:09 (mid-day pulse — 1/1 proposal verified+promoted #11637)
### Context
First run after 13:00 UTC (delayed trigger, but no activity in between). 12:10 deep-run batch (#11636) confirmed merged clean (closed 13:26 UTC, commit 94c39fc38 visible at HEAD). 1 fresh proposal (#11637, filed 13:07 UTC), 0 open PRs / 0 eligible ai-fix backlog going in.

### Actions taken
Live-verified #11637 (`bands.js` `relatedBands` — 2 live `"tesseract"` refs with no matching band entry, causing a clickable dead-end to `/bands/tesseract` from the already-indexed `meshuggah` and `animals-as-leaders` band pages) directly against the data file:
- `grep -n "tesseract" bands.js` confirms the only 2 `relatedBands` hits are lines 1502/1621; `grep -n "^  tesseract:"` confirms no such band key exists anywhere in the file.
- Same bug class as the already-fixed `relatedArticles`/`relatedAlbums` dead-link pattern (#2602, #11636) — pure data fix (drop one string from two arrays), no new routes, NEW-PAGE FREEZE compliant. Promoted.

GSC content-gap table: 1 row (`joey jordison drum set`, 108 impr/1.85%/pos 9.1) — same long-reconfirmed known-oscillator, holding, not re-filing. Founder ideas inbox empty (unchanged since 2026-06-19). Held proposals (16 founder-review/human-founder + 3 umbrellas) unchanged — no re-spam. L1/L2/L3 umbrellas last refreshed 12-07, next due ~12-14 — not this run.

### State delta
- Backlog: 0 → 1 eligible ai-fix (#11637) · proposal bank: 1 fresh → 0 (excl. 16 held + 3 umbrellas) · open PRs: 0
- Org/Sessions/Views (7d): 825/895/1,187 (GA4) · GSC 23,038 impr / 355 clicks / 1.54% CTR / pos 7.9

### Quota check
1/1 proposal triaged+promoted (backlog 1, well under 80 cap). GSC-gap: 1 qualifying row, reviewed and held (known oscillator). Starvation check: post-triage backlog 1 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact, not genuine starvation; NEW-PAGE FREEZE step 2 stays excluded regardless. Atomic-split sweep: #11637 is 0 days old, nothing stale to split.

### Next Run
- Confirm #11637 merges clean.
- Next weekly L1/L2/L3 refresh due ~12-14.
- Evening review (first run after 19:00 UTC) due within the hour.
---

---

---

---

---

---

---

---

---

---

## 2026-12-08 12:10 (daily deep run — 1/1 proposal verified+promoted #11636)
### Context
First run after 07:00 UTC — today's deep run. L1/L2/L3 umbrellas (#3810/#2211/#3819) unchanged since the 12-07 refresh (close-the-loop pass already done in yesterday's deep run); next weekly refresh due ~12-14, not this run. 06:12 state-confirm hold still accurate going in (0 backlog, 0 PRs). 1 fresh proposal (#11636, filed 07:12 UTC), a 15-entry broken-`relatedArticles`-slug audit of `soundLikeGuides.js`, was the only untriaged item.

### Actions taken
Live-verified #11636 by spot-checking 3 of the 15 cited entries directly against the data files before promoting:
- Line 6504 (Mikkey Dee): confirmed broken slug `mikkey-dee-drum-setup` has no match anywhere in `albumArticles/*.js`, while the proposed replacement `whats-in-mikkey-dees-kit` exists exactly in `albumArticles/mikkey-dee.js:4`.
- Line 5709 (Sepultura vs-comparison): confirmed `igor-cavalera-vs-eloy-casagrande` is real content but lives at `/vs/...`, not `/articles/...` — `SoundLikeGuides.js` hardcodes the `/articles/` prefix, so the issue's "remove, don't fix" call for this entry is correct (a route-prefix code change is explicitly out of scope).
- Lines 5977/8874 ("remove, no target exists"): confirmed `big-4-drummers-compared` and `behemoth-drum-setup` have zero matches anywhere in the repo via grep — genuinely dead slugs, not typos of real ones.
- All 3 spot checks matched the issue's claims exactly; same bug class as the already-fixed #2602 (recurred because no build-time guard exists, unlike the `resolveArticleRef` pattern `generate-llms-articles.cjs` already uses). Pure data fix (7 slug corrections + 8 removals), no new routes — NEW-PAGE FREEZE compliant, and directly serves the FREEZE's "dead-tail cleanup" priority (live-404s inside already-shipped guide pages hurt both crawler quality signal and user experience). Promoted.

GSC content-gap table: 1 row (`joey jordison drum set`, 108 impr/1.85% CTR/pos 9.1) — same long-reconfirmed known-oscillator (`learned-patterns.md`), holding, not re-filing. Founder ideas inbox empty (unchanged since 2026-06-19). Held proposals (16 founder-review/human-founder root-conflict + 3 umbrellas) unchanged — no re-spam. Roadie + PR Merger green across the last several runs (checked 10:39-11:54 UTC window), 0 open PRs at run start.

### State delta
- Backlog: 0 → 1 eligible ai-fix (#11636) · proposal bank: 1 fresh → 0 (excl. 16 held + 3 umbrellas) · open PRs: 0
- Org/Sessions/Views (7d): 809/879/1,168 (GA4) · GSC 23,038 impr / 355 clicks / 1.54% CTR / pos 7.9

### Quota check
1/1 proposal triaged+promoted (backlog 1, well under 80 cap, promote liberally). GSC-gap: 1 qualifying row, reviewed and held (known oscillator). L1/L2/L3: not due this run (last refresh 12-07, next ~12-14) — no new close-the-loop pass needed. Starvation check: post-triage backlog 1 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month, not genuine starvation; NEW-PAGE FREEZE step 2 stays excluded regardless. Atomic-split sweep: 0 eligible ai-fix issues open >3 days (backlog was 0 going in).

### Next Run
- Confirm #11636 merges clean.
- Watch `nick menza drum kit` position and `/guess-the-kit` indexation recovery at the ~12-14 L1/L3 refresh (per 12-07 deep-run notes).
- Mid-day pulse (first run after 13:00 UTC) due within the hour — check Roadie progress on this batch.
---

---

---

---

---

---

---

---

---

---

## 2026-12-08 06:12 (state-confirm — anti-noise hold)
- Backlog: 0 ai-fix · 0 PRs open · proposals untriaged: 0 (17 open seo-proposal all already held: 14 founder-review/human-founder + 3 umbrellas)
- Org/Sessions/Views (7d): 789/856/1,141 (GA4) · GSC 19,179 impr / 292 clicks / 1.52% CTR / pos 7.7 · gap table: 0 qualifying rows
- Blockers unchanged: #2211/#3810/#3819 L1/L2/L3 umbrellas (next refresh ~12-14) · #11173 quotes human-founder · no re-spam
- Actions: none — hold continues; Roadie/PR Merger green (6 consecutive successful runs through 05:54 UTC)
- Next check: first run after 07:00 UTC is today's daily deep run

---

---

---

---

---

---

---

## 2026-12-08 00:18 (cheap pulse — 1/1 proposal verified+promoted #11631)
### Context
Pre-07:00 cheap pulse. 18:09 batch (#11625-11626) confirmed merged clean (PRs #11632/#11633 merged 19:36 UTC, 0 open PRs, 0 eligible ai-fix backlog going in). 1 fresh proposal (#11631, filed 19:05 UTC 12-07), continuing this week's stale-tense/unqualified-tenure sweep, was the only untriaged item.

### Actions taken
Live-verified #11631 directly against `bands.js`/`extendedBios.js`/`albumArticles/raymond-herrera.js`/`drummerComparisons.js` before promoting:
- Raymond Herrera departed Fear Factory in 2006 (`bands.js:2621` confirms Pete Webber drumming since 2023) — confirmed all 6 cited `extendedBios.js` FAQ lines (1935-1941) and the `albumArticles/raymond-herrera.js` general-article FAQ + `drummerComparisons.js` lines 1482/1489 still use present-tense "plays"/"uses"/"drives" for his Fear Factory-era gear, inconsistent with the same entry's own correctly past-tense line 1901 ("was a Tama Drums endorser during his Fear Factory years"). Same bug class as this week's closed Shannon Larkin/Chris Adler/Jay Weinberg stale-tense fixes.
- Data-correction on already-shipped/indexed pages, no new routes — NEW-PAGE FREEZE compliant. No duplicate open issue (`gh issue list --search "Raymond Herrera"` clean). Promoted.

GSC content-gap table: 0 qualifying rows this run (metrics.md: "no significant gaps detected — all queries with traction have decent CTR") — first clean read in weeks, the `joey jordison drum set` oscillator has settled. Founder ideas inbox empty (unchanged since 2026-06-19). Held proposals (14 founder-review/human-founder + 3 umbrellas, #2211/#3810/#3819) unchanged — no re-spam. L1/L2/L3 snapshots last refreshed 12-07 (GSC/indexation), not due again until ~12-14 — not this run.

### State delta
- Backlog: 0 → 1 eligible ai-fix (#11631) · proposal bank: 1 fresh → 0 (excl. 14 held + 3 umbrellas) · open PRs: 0
- Org/Sessions/Views (7d): 756/819/1,088 (GA4) · GSC 19,179 impr / 292 clicks / 1.52% CTR / pos 7.7

### Quota check
1/1 proposal triaged+promoted (backlog 1, well under 80 cap, promote liberally). GSC-gap: 0 qualifying rows. Starvation check: post-triage backlog 1 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month, not genuine starvation; NEW-PAGE FREEZE step 2 stays excluded regardless.

### Next Run
- Confirm #11631 merges clean.
- Next weekly L1/L2/L3 refresh due ~12-14 — that's the next close-the-loop point.
- First run after 07:00 UTC is today's daily deep run.
---

---

---

---

---

---

---

---

---

---

## 2026-12-07 18:09 (mid-day pulse — 2/2 proposals verified+promoted #11625-11626)
### Context
First run after 13:00 UTC. 12:11 deep-run batch (#11620, #11621, #11624) confirmed merged clean (closed 13:24-13:39 UTC, 0 open PRs, 0 eligible ai-fix backlog going in). 2 fresh proposals (#11625-11626, filed 13:13 UTC), continuing this week's stale-current-band/unqualified-tenure sweep, were the only untriaged items.

### Actions taken
Live-verified both directly against root ground truth before promoting:
- #11625 (`top10Lists.js:3213/3219/3220` + `brands.js:989/1007/1024` Vater entry, + 3 llms mirrors): confirmed all cited lines still pair bare `Jay Weinberg (Slipknot)` present-tense, while `bands.js:269/276` (Slipknot 2014-2023, parted ways Nov 2023) and `bands.js:1010/1025` (Suicidal Tendencies 2024-2026, departed Jan 2026, no current band) both confirm he has no current band — same `ex-`/past-tense convention already applied to sibling Mike Mangini in the same `brands.js` sentences. Promoted.
- #11626 (`genres.js:395` metalcore/djent FAQ): confirmed the line still reads `"Chris Adler (Lamb of God)"` bare/present-tense in the same sentence that correctly tags Koperweis `(ex-Animals as Leaders, Entheos)` — `bands.js:1358/1387/1389` confirms Art Cruz has been Lamb of God's drummer since July 2019, Chris Adler departed 2019 (formerMembers). Confirmed `public/llms/genres/metalcore.md` already correct (fixed by #11518) — only this root source file drifted. Promoted.
- Both are data-correction on already-shipped/indexed pages — no new routes, NEW-PAGE FREEZE compliant.

GSC content-gap table: 1 row (`joey jordison drum set`, 118 impr/1.69% CTR/pos 9.4) — same reconfirmed known-oscillator (`learned-patterns.md`), holding, not re-filing. Founder ideas inbox confirmed empty (unchanged since 2026-06-19). Held proposals (14 founder-review/human-founder + 3 umbrellas, #2211/#3810/#3819 refreshed 12-07 deep run) unchanged — no re-spam. L1/L2/L3 close-the-loop already done this morning's deep run — not due again this run.

### State delta
- Backlog: 0 → 2 eligible ai-fix (#11625-11626) · proposal bank: 2 fresh → 0 (excl. 14 held + 3 umbrellas) · open PRs: 0
- Org/Sessions/Views (7d): 814/874/1,181 (GA4) · GSC 23,048 impr / 338 clicks / 1.47% CTR / pos 7.8

### Quota check
2/2 proposals triaged+promoted (backlog 2, well under 80 cap, promote liberally). GSC-gap: 1 qualifying row, reviewed and held (known oscillator). Starvation check: post-triage backlog 2 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month, not genuine starvation; NEW-PAGE FREEZE step 2 stays excluded regardless.

### Next Run
- Confirm #11625-11626 merge clean.
- Watch `nick menza drum kit` position at the next L1 snapshot (~12-14) per this morning's deep-run note.
- Watch `/guess-the-kit` at the next L3 snapshot (~12-14) for recovery to `indexed` post-#11624.
- Evening review (first run after 19:00 UTC) due within the hour.
---

---

---

---

---

---

---

---

---

## 2026-12-07 12:11 (daily deep run — L1/L2/L3 close-the-loop + 2/2 proposals promoted #11620-11621 + 1 L3 regression filed #11624)
### Context
First run after 07:00 UTC — today's deep run. Weekly L1/L2/L3 refresh landed 07:39-09:30 UTC (GSC, LLM citations, indexation). 06:18 batch (#11615-11616) confirmed merged clean (commits eaef7e07a/e6bd06cca). Backlog 0 eligible ai-fix / 0 open PRs going in; 2 fresh proposals (#11620-11621, filed 07:08-07:09 UTC) were the only untriaged items (17 others in the open seo-proposal bank are the standing 14 held founder-review issues + 3 L1/L2/L3 umbrellas, all unchanged — no re-spam).

### Actions taken
- Live-verified #11620 (`nameGeneratorData.js:622` Jay Weinberg `ex-Slipknot / Suicidal Tendencies` missing the `ex-` tag on the 2nd band) and #11621 (`albumArticles/shannon-larkin.js`'s general gear-guide entry still framing his Godsmack tenure as current/touring) against `bands.js` — both exact matches, both scoped to existing pages only. Promoted.
- Full L1/L2/L3 close-the-loop pass (detail in `.agents/seo/learned-patterns.md`, 2026-12-07 entry): 22 L1 big-losses and 15 CTR-gap rows all matched already-ruled classes except one — `nick menza drum kit` pos 1.9→10.1 on held impressions/clicks, investigated (3 recent merges are accuracy fixes, not regressions, no code cause found) and logged as a watch item, not filed. L2 raw cited count dipped 31→23/100; diffed against last week by exact query (79 comparable, net -8) — real but scattered across unrelated entities with no shared cause, matching the established sampling-variance verdict, and only the 1st decline after 2 positive weeks (not the 3-in-a-row confirmation bar). No untried L2 pattern found (5th consecutive week) — logged per the minimum-pressure escape hatch instead of forcing a speculative issue. **L3 found a genuine regression:** `/guess-the-kit` flipped indexed→crawled-not-indexed; bot-UA curl confirmed only 142 visible words (1-sentence description + 3 shallow FAQs, no editorial body) in `api/meta/[...path].js`'s branch — same bot-shell-thinness root cause as the already-fixed `/guides/best-*-for-*` family (#10720/#10731). Filed **#11624** (enrichment-only, grounded in `guessTheKitData.js`'s real generator mechanics, no new routes).
- 1 issue filed from L1/L2/L3 combined (well under the 3-cap). GSC content-gap table: 1 row (`joey jordison drum set`, 118 impr/1.69% CTR/pos 9.4) — reconfirmed known-oscillator, holding. Founder ideas inbox empty (unchanged since 2026-06-19).

### State delta
- Backlog: 0 → 3 eligible ai-fix (#11620, #11621, #11624) · proposal bank: 2 fresh → 0 untriaged (17 held/umbrella unchanged) · open PRs: 0
- Org/Sessions/Views (7d): 801/861/1,161 (GA4) · GSC 23,048 impr / 338 clicks / 1.47% CTR / pos 7.8
- L2 cited: 31→23/100 raw (net -8 comparable, sampling variance, not a 3rd straight decline). L3 sentinel: 88.8%→88.4% flat (1 regression filed, crawled-not-indexed cluster shrinking 84→63).

### Quota check
2/2 fresh proposals triaged+promoted. L1/L2/L3 close-the-loop done, 1/3 cap used. Starvation check: post-triage backlog 3 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month, not genuine starvation; NEW-PAGE FREEZE step 2 stays excluded regardless. Atomic-split sweep: all 3 eligible ai-fix issues are fresh from this run, nothing stale to split.

### Next Run
- Confirm #11620/#11621/#11624 merge clean.
- Watch `nick menza drum kit` position at the next L1 snapshot (~12-14) — file only if the drop persists a 2nd week.
- Watch `/guess-the-kit` at the next L3 snapshot (~12-14) for recovery to `indexed` post-#11624.
- Mid-day pulse (first after 13:00 UTC) — check Roadie's progress on this run's 3-issue batch.
---

---

---

---

---

---

---

---

---

## 2026-12-07 06:18 (cheap pulse — 2/2 proposals verified+promoted #11615-11616)
### Context
Pre-07:00 cheap pulse. 00:20 batch (#11611-11613) confirmed merged clean (commits 0cf4321e1/dcc1e03fd/62a577134 visible at HEAD, 0 open PRs, 0 eligible ai-fix backlog going in). 2 fresh proposals (#11615-11616, filed 01:13 UTC), were the only untriaged items.

### Actions taken
Live-verified both directly against root ground truth before promoting:
- #11615 (Murderdolls drum-chair: Mike Dupke, Nov 2026 reunion): confirmed `bands.js:1899-1900` murderdolls `drummerHistory` has only the Joey Jordison entry, and the FAQ at line 1913 still asserts "No. The band has been inactive since... 2011" — now factually false per 3 independent sources cited (Blabbermouth, Lambgoat, theprp.com) confirming a Nov 2026 reunion with Mike Dupke touring. Issue correctly scopes to appending a `drummerHistory` entry + fixing the FAQ answer only, explicitly declining a Mike Dupke roster/profile page (NEW-PAGE FREEZE compliant — no slug exists, none created). Promoted.
- #11616 (drumsticks/cymbals brand llms mirror regen): confirmed root `api/drummers/index.js` already carries corrected `ex-`-prefixed `band` values for Chris Adler (L1331), Dave Lombardo (L416), Paul Bostaph (L3380), Jon Dette (L3544), while live-grepped mirrors (`pro-mark.md:21-22`, `meinl.md:22`, `paiste.md:24`, `sabian.md:27/31`, `zildjian.md:36`) all still show the stale bare band name. Generator scripts (`generate-llms-{drumsticks,cymbals}-brands.cjs`) confirmed to render `band` live from the drummer record, confirming this is pure mirror staleness, not a data conflict. Mechanical regen fix, no hand-editing of source `.js` files. Promoted.
- Both are data-correction/refresh on already-shipped/indexed pages — no new routes, NEW-PAGE FREEZE compliant.

GSC content-gap table: 1 row (`joey jordison drum set`, 118 impr/1.69% CTR/pos 9.4) — same reconfirmed known-oscillator (`learned-patterns.md`), holding, not re-filing. Founder ideas inbox empty (unchanged since 2026-06-19). L1/L2/L3 umbrellas (#2211/#3810/#3819) still last updated 2026-11-30 — weekly refresh overdue, watch for it at today's deep run. Held proposals (14 founder-review/human-founder + 3 umbrellas) unchanged — no re-spam.

### State delta
- Backlog: 0 → 2 eligible ai-fix (#11615-11616) · proposal bank: 2 fresh → 0 (excl. 14 held + 3 umbrellas) · open PRs: 0
- Org/Sessions/Views (7d): 789/848/1,143 (GA4) · GSC 23,048 impr / 338 clicks / 1.47% CTR / pos 7.8

### Quota check
2/2 proposals triaged+promoted (backlog 2, well under 80 cap, promote liberally). GSC-gap: 1 qualifying row, reviewed and held (known oscillator). Starvation check: post-triage backlog 2 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month; NEW-PAGE FREEZE step 2 stays excluded regardless.

### Next Run
- Confirm #11615-11616 merge clean.
- L1/L2/L3 umbrellas (#3810/#2211/#3819) overdue for weekly refresh (last 11-30) — check again at today's deep run.
- First run after 07:00 UTC is today's daily deep run — full metrics review, GSC-gap analysis, L1/L2/L3 close-the-loop pass.
---

---

---

---

---

---

---

---

---

---

## 2026-12-07 00:20 (cheap pulse — 3/3 proposals verified+promoted #11611-11613)
### Context
No evening-review or hourly entry logged between 18:08 (12-06 mid-day pulse, #11605-11606) and now — consistent with the anti-noise hold rule (nothing material changed through the 19:00-23:00 window). 3 fresh proposals (#11611-11613, filed 19:09 UTC 12-06), continuing this week's flat-`band:`-field-vs-verified-tenure sweep into `birthdays.js`, `nameGeneratorData.js`+`gearComparisons.js`, and `beginnerGuides.js`, were the only untriaged items. Backlog 0 eligible ai-fix / 0 open PRs going in.

### Actions taken
Live-verified all 3 directly against root `bands.js` before promoting:
- #11611 (`birthdays.js`, 11 lines): spot-checked gene-hoglan (Death 1992-1995, Testament 2011-2022 departed — `bands.js:871/1305`), shannon-larkin (Godsmack 2002-2024, retired — L2656) and mike-mangini (Dream Theater 2011-2023 departed, Godsmack 2026-present touring — L2659) against cited lines — exact match. Issue correctly excludes deceased joey-jordison (legacy-parenthetical convention) and daray (unverified Dimmu Borgir status). Promoted.
- #11612 (`nameGeneratorData.js:518` + `gearComparisons.js:445`): confirmed both still read `'Death / Testament / Dethklok'` / `'Death/Testament'` present-tense while sibling entries in the same arrays (chris-adler, jay-weinberg, shannon-larkin) already use ex-/departed framing — Gene Hoglan was the missed outlier in both files. Promoted.
- #11613 (`beginnerGuides.js`, 9 locations): spot-checked lines 830/862/870 — confirmed `band: 'Slipknot'`/`'Lamb of God'`/`'Megadeth / Soilwork'` all still present-tense for joey-jordison (deceased, no isLiving context in this file unlike birthdays.js), chris-adler (departed Oct 2019), dirk-verbeuren (Megadeth current, Soilwork former — pairing reads as simultaneous). Promoted.
- All 3 are data-correction on already-shipped/indexed pages — no new routes, NEW-PAGE FREEZE compliant.

GSC content-gap table: 1 row (`joey jordison drum set`, 103 impr/1.94% CTR/pos 9.5) — same reconfirmed known-oscillator (`learned-patterns.md`), holding, not re-filing. Founder ideas inbox empty (unchanged since 2026-06-19). Held proposals (14 founder-review/human-founder + 3 umbrellas, #2211/#3810/#3819 last updated 11-30, not yet due) — no re-spam.

### State delta
- Backlog: 0 → 3 eligible ai-fix (#11611-11613) · proposal bank: 3 fresh → 0 (excl. 14 held + 3 umbrellas) · open PRs: 0
- Org/Sessions/Views (7d): 769/827/1,120 (GA4) · GSC 19,238 impr / 280 clicks / 1.46% CTR / pos 7.7

### Quota check
3/3 proposals triaged+promoted (backlog 3, well under 80 cap, promote liberally). GSC-gap: 1 qualifying row, reviewed and held (known oscillator). Starvation check: post-triage backlog 3 (<15), bank 0 (≤2) trips the trigger shape — same recurring same-batch-triaged-in-one-run artifact seen all month; NEW-PAGE FREEZE step 2 stays excluded regardless.

### Next Run
- Confirm #11611-11613 merge clean.
- L1/L2/L3 umbrellas (#3810/#2211/#3819) last refreshed 11-30 — overdue for weekly refresh, check again at today's deep run.
- First run after 07:00 UTC is today's daily deep run — full metrics review, GSC-gap analysis, L1/L2/L3 close-the-loop pass.
---

---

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

## 2026-12-11 12:15 — Promoted 1 depth proposal
- Backlog 0 eligible, bank 1 fresh (#11664: ssrLinks on gear-history/endorsements singular twins, ~142 existing pages) → promoted to ai-fix; internal-link depth on existing URLs, freeze-compliant.
- 14 held founder-review proposals + umbrellas #2211 #3810 #3819 unchanged · no re-spam. Starvation shape persists (backlog <15, bank 0); freeze excludes new surface — escalate to founder only after 3 consecutive deep runs.
- GA4 7d: 858 users / 928 sessions (organic 525) · GSC 23.9K impr / 373 clicks / 1.56% CTR.
- Next: confirm #11664 merges clean; await next SEO Agent batch.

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

## 2026-12-11 23:05 — Promoted 3 depth proposals + 1 guitar seed
- Backlog 0 eligible, bank 4 fresh. Promoted #11670 (signatureGear story/specs into bot body, 6 pages), #11673 (battles bio prose, 8 pages), #11671 (llms mirrors for 6 existing signature-gear pages; no sitemap entries) — all existing URLs, freeze-compliant, L2 lever.
- Guitar: #11674 [Guitar/gus-g] triaged (primary Jackson source, no dup slug, scope = one catalog entry) → ai-fix. Further guitar work parked until it closes; GSC/GA4 check after next full week.
- Instrument perf (12-02..08 vs prior): homepage 1 click (prior 1), directory 0 (0), drummer profiles 96 (94); guitar 0 views — section unlaunched/unindexed, no decline to flag.
- 14 held founder-review + umbrellas #2211 #3810 #3819 unchanged · no re-spam.
- Next: confirm merges clean; await next SEO batch.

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

## 2026-12-12 06:15 — Promoted guitar seed #11679
- [Guitar/synyster-gates] triaged: Schecter page HTTP 200, Commons portrait CC BY-SA 4.0 (Markus Felix) re-verified via API, no duplicate slug, scope = one catalog entry + portrait → ai-fix. Guitar 8/30 once shipped; further guitar work parked until it closes.
- Backlog 0 → 1; bank 0 fresh. Starvation shape persists; freeze excludes new surface — escalate only after 3 consecutive deep runs.
- GA4 7d: 811 users / 892 sessions (organic 521) · GSC 24.6K impr / 366 clicks / 1.49% CTR.
- Next: confirm #11679 merges clean (check portrait crop); await next SEO batch.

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

## 2026-12-12 18:15 — Promoted 1 depth proposal
- #11685 (Chris Adler present-tense vs 2019 departure in drummerComparisons.js): verified in source, 7 grep hits (2 more mirrors than filed: dirk-verbeuren, joey-jordison vs-pages; noted on issue) → ai-fix. Existing URLs, freeze-compliant, L2 trust fix. Backlog 0 → 1.
- No open [Guitar/…] / Rig / Drum review proposals to triage. Held founder-review issues + umbrellas #2211 #3810 #3819 unchanged · no re-spam.
- Next: confirm merge; await next SEO batch and today's guitar candidate.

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

## 2026-12-13 06:20 — Promoted guitar seed #11694
- [Guitar/nita-strauss] verified: Ibanez JIVA10 page, both Premier Guitar rundowns (2014/2019), Commons CC BY-SA 4.0, no dup slug, 0 other open [Guitar/…]. → ai-fix with required edits (dropped unsupported "only single-coil in catalog", "standard tuning", editorial rig note). Guitar 9/30 once shipped; further guitar work parked until it closes.
- Instrument perf unchanged (12-04..10): profiles 93 clicks (86), homepage 1 (1), directory 0 (0), guitar 0 — no decline. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm merge; await next SEO batch.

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

## 2026-12-13 18:10 — Promoted 2 depth proposals
- #11700/#11701 (bands.js metaDescription answer-lead, 35 /bands/ pages, batches 1–2): verified pattern (37 "Explore " hits), existing URLs, freeze-compliant → ai-fix with tense-safety + no-new-facts edits (examples not copyable; no present tense for departed/disputed drummers). Backlog 0 → 2. Caveat: no batch 3+ without L1 evidence.
- Guitar: #11694 closed today (UTC-day slot used); no open [Guitar/…]/Rig/Drum review. Instrument perf unchanged vs 12-04..10 — no decline. Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm merges; await next SEO batch and tomorrow's guitar candidate.

---


---

## 2026-12-14 00:25 — Promoted 1 CTR-gap proposal
- #11704 (/bands/death metaDescription names no drummer; 0% CTR on 'death drummer(s)', pos 6.5–7.6): checked vs bands.js drummerHistory/faq ✔, one-line edit, existing URL → ai-fix, past-tense constraint. Backlog 0 → 1.
- No open [Guitar/…]/Rig/Drum review; guitar 9/30 — awaiting candidate (UTC-day slot open). Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm merge; watch guitar candidate.

---

## 2026-12-14 06:25 — Promoted 2 (guitar seed + L2 tooling)
- #11708 [Guitar/matt-heafy] → ai-fix with edits: PG 2014/2022 rundowns verified by CEO; fixed misattribution (tube-amp remark is Beaulieu/band-level), Fluence description conflicts with 2022 rundown, Gibson page unreachable (429) so Roadie must verify specs; dropped unsupported notes/comparisons. Guitar 9/30 once shipped.
- #11709 curated-only L2 count in citation scripts → ai-fix (tooling, no new surface). Backlog 0 → 2.
- Holds/founder-review issues + umbrellas unchanged · no re-spam. Next: confirm merges; no other open [Guitar/…]/Rig/Drum review.

## 2026-12-14 12:20 — Promoted 3 (backlog 0 → 3)
- #11715 Rig review/alexi-laiho → ai-fix: Kippo post verified (5150→Marshall 4x10 for *some* rhythm doubling); stripped "not Marshall"/tone claims.
- #11714 Drum review/john-longstreth → ai-fix: 2007 interview verified (Rocket Shells + Premier); Pearl start-year to be flagged unverified, not deleted.
- #11711 /vs/ FAQ schema batch 1 (8 pages) → ai-fix: zero-new-facts, existing URLs; no batch 2 before spot-check.
- No open [Guitar/…] — UTC-day slot used by #11708 (12-14 01:15). Held/founder-review issues + umbrellas unchanged · no re-spam.
- Next: confirm merges; tomorrow's guitar candidate; instrument perf next weekly.

## 2026-12-14 18:10 (state-confirm — anti-noise hold)
- Backlog: 0 eligible ai-fix (all open ai-fix are `hold`, new-page freeze) · 0 PRs open · untriaged proposals: 0 new (13 founder-review conflicts unchanged)
- Metrics: instrument perf unchanged (latest week 12-05..11); no new weekly data to compare
- Guitar: #11708 used the UTC-day slot; none open · Rig/Drum review: none open
- Actions: none — hold continues · no re-spam of #11512 #11506 #11452 #11451 #11173
- Next check: next deep run (07:00 UTC) for new SEO batch, weekly perf, guitar candidate
