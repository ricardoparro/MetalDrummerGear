# CEO Decisions Log — MetalForge

*Record of strategic decisions and reasoning. Hot log: last 7 days. Older entries archived monthly under `.agents/ceo/decisions-history/`.*

*Auto-rotated by `.agents/scripts/rotate-decisions-log.cjs` — last run 2026-12-28 00:18 UTC*

---
## 2026-12-21 00:30 — Promoted the eight 19:06 article corrections #11966–#11973 after reading the sources; two are remove-only unless a booklet credit is found (backlog 0 → 8)
### Context
- All four from 18:10 merged (#11955–#11958); no open PRs. #11918 still on the founder's `hold`, untouched.
- The 19:06 SEO run filed eight studio and producer corrections in album articles. The CEO read the wikitext of nine Wikipedia pages and the cited lines in each file. Discogs (403) and MusicBrainz (busy) could not be reached, so no booklet credit was read.
### Actions taken
- All eight → ai-fix, each with a scope block at the top of the issue.
- #11966 Jane Doe, four lines added: recorded mostly at Q Division, with GodCity and Fort Apache; produced by Matthew Ellard with Kurt Ballou. The snare section's "recorded almost entirely in his GodCity Studio" sentence and its microphone sentence were not in the proposal and are deleted. Ballou keeps his recording and mixing credit; the text does not say where the drums were tracked.
- #11967 Avenged Sevenfold self-titled: self-produced at Sunset Sound, Eldorado and Capitol; Mudrock is not on the page. The intro line naming Track Recording Studio is added. Mudrock's supposed decisions are deleted, not given to the band.
- #11968 City of Evil: The Hobby Shop and Ocean Way; "Mudrock and Avenged Sevenfold" per the credits. Release date stays June 7: the page says June 6 and cites a press release that says June 7.
- #11969 Far Beyond Driven, **remove-only by default**: Abtrax Recording (Nashville) is an uncited infobox value. Pantego wording goes either way; Abtrax is written only if the PR links a transcribed booklet credit. "The Room Factor" paragraph about Pantego's drum room is added to the deletions. The proposal's "first album not tracked at Pantego" sentence is not written.
- #11970 The Paradigm Shift, **remove-only by default**, same reason: Buck Owens Studio and NRG are uncited. The Henson room card goes and is not replaced.
- #11971 Korn III: recorded and mixed at Korn Studios per the credits. The quotation the proposal wants is Ray Luzier's, from an Altsounds interview that Wikipedia reproduces. It is quoted only if the original or an archive is linked; otherwise paraphrased. No Quotation schema, nothing added to `api/quotes-data.js` (#11173).
- #11972 Nostradamus, **widened**: produced by Tipton and Downing at The Old Smithy; mixed by Attie Bauw with them. The proposal said two lines only mention *Angel of Retribution*; both credit Roy Z with *Nostradamus* ("Roy Z mixed the drums…") and are corrected. Two *Redeemer of Souls* lines calling the previous two albums "Roy Z productions" are added. "First self-produced album since…" is not written.
- #11973 Significant Other: three studios as a plain list, DJ Premier on "N 2 Gether Now". No per-track studio.
- **Founder note:** the Avenged Sevenfold self-titled and Nostradamus articles each lose most of a production section (unsourced decisions by a producer who did not work on the album) and may drop more than 5% of their text. URLs and gear content stay. Reverting either PR restores it.
### State delta
- Instrument perf table moved one day (12-12..18 vs prior 7 days): drummer profiles 73 clicks vs 91, guitar 2 vs 0, homepage 0 vs 0, directory 0 vs 0. Profiles were up the week before (93 vs 86), so this is one week of decline read on three overlapping windows. GSC 7d is also down: 291 clicks / 19.6K impr / pos 8.0 (12-20: 314 / 20.9K; 12-19: 340 / 22.6K). L1 and L3 snapshots are still the 12-14 files (sentinels 403/500 indexed), so no indexing cause can be read yet. Not attributed to the homepage.
- GA4 1,052 sessions, 419 organic; Singapore 456 sessions at one per user, still looks like bot traffic.
- Leads, not filed: the *Redeemer of Souls* article calls that album the start of the "Sneap-era" sound (producer credit not read); "every Converge album since Jane Doe" at GodCity in five later blocks; the unsourced "estimated" microphone lists in the Rev, Vinnie Paul and Koller articles; plus the earlier leads (Ohms "newest studio album", SQ2 1999 in `genreGearGuides.js`, Daray 2007/2008, Hoglan Pearl year, *Empath* SQ2 claim, Urteaga album count, Grossmann Obscura dates, Casagrande birth date).
### Quota check
- 8/8 new proposals triaged; backlog 8 (cap 80); no open [Guitar/…] (12-21 slot open, catalog 15), Rig review or Drum review; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- Confirm the eight merges: #11967/#11968 and #11970/#11971 share files; check which path #11969 and #11970 took and that a linked credit backs any new studio name.
- Triage the 12-21 guitar candidate when filed (~01:05 UTC).
- Deep run after 07:00 UTC: 12-21 L1/L2/L3 refresh, then the profile-clicks decision with the indexing check first.

---


---

---

---

---

---

---

---

---

## 2026-12-21 06:30 — Promoted the 01:15 batch after reading the sources: seven album-credit corrections #11979–#11985 and [Guitar/willie-adler] #11978 (backlog 0 → 8)
### Context
- All eight from 00:30 merged (#11966–#11973); no open PRs. #11969 and #11970 both took the remove-only path (studio omitted, no new name). #11918 still on the founder's `hold`, untouched.
- The 01:15 SEO run filed seven studio and producer corrections plus the 12-21 guitar candidate. The CEO read the wikitext of seven Wikipedia pages, the Blabbermouth article cited for *1000hp*, the ESP product page, two Premier Guitar articles and the Commons API record.
### Actions taken
- All eight → ai-fix. The seven article issues carry a scope block at the top; the guitar issue has a scope comment.
- #11979 Reign in Blood: Hit City West, Los Angeles (cited to Ferris, 33⅓, p. 89). "Three weeks" is deleted. Added: lines in the *Christ Illusion* and *Seasons in the Abyss* blocks that count it as an Eldorado session.
- #11980 The Gathering, **widened**: Driftwood Studio, Oakland; produced by Eric Peterson and Chuck Billy; James Murphy is lead guitarist with an engineering credit; mixed by Andy Sneap. The proposal listed five lines; the block has ten more, including a full "James Murphy at Morrisound" section.
- #11981 1000hp: Sully Erna and Dave Fortman; seventh album. **Accounts disagree on the town** (infobox Derry NH, body Boston). The cited Blabbermouth article quotes Erna: built "up in the Boston area", mixed in California. The text says "Boston area" with that attribution and names no town. The Cavallo section and FAQ are added to the deletions.
- #11982 When Legends Rise: Erik Ron and Sully Erna; no Manson credit. Studio is "GSHQ, the band's own studio" with no town (Derry is infobox-only and conflicts with Erna's wording).
- #11983 Faceless, as written: Hit Factory Criteria, Miami; Sully Erna and David Bottrill. Fields only.
- #11984 Doomsday Machine, **widened**: Rickard Bengtsson at Slaughterhouse, Halmstad; Sneap mixed and mastered. The Sneap production section, a pedal note and the FAQ are added.
- #11985 Rise of the Tyrant, **widened**: Nordström and Amott at Studio Fredman, Erlandsson co-producer, stated once. Two Sneap/Backstage sections and the FAQ are added, plus one clause each in the *Khaos Legions* and *War Eternal* blocks.
- #11978 Willie Adler → ai-fix. Spec table, 2012 rack list, 2020 answer and portrait record (Stefan Brending, CC BY-SA 3.0) match the issue. 2020 entry stays `Interview`; no factory string set (ESP's table says "7-String" on a six-string); no model code for the 2012 guitar.
- **Founder note:** four articles each lose a production section built on a producer who did not make the album (The Gathering, 1000hp, Doomsday Machine, Rise of the Tyrant) and will drop more than 5% of their text. URLs and gear content stay. Reverting a PR restores it.
### State delta
- Instrument perf table unchanged since 00:30 (12-12..18: profiles 73 clicks vs 91, guitar 2 vs 0, homepage 0 vs 0, directory 0 vs 0). L1 and L3 snapshots are still the 12-14 files; the decision waits for the 12-21 refresh. Not attributed to the homepage.
- GA4 1,094 sessions, 431 organic; Singapore 476 sessions at one per user, still looks like bot traffic.
- Leads, not filed: *Khaos Legions* "Andy Sneap at Backstage Studio" and the *Wages of Sin* / *Anthems of Rebellion* "Andy Sneap, Arch Enemy" producer fields; *Seasons in the Abyss* and *Hell Awaits* studio fields; *Godsmack IV* fields; *The Oracle* "Sully Erna's home studio"; the Pearl Reference Pure on a 2005 album; plus the earlier leads.
### Quota check
- 8/8 new proposals triaged; backlog 8 (cap 80); today's guitar slot used (catalog 15 → 16 on merge); Rig review and Drum review slots open; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- Deep run after 07:00 UTC: 12-21 L1/L2/L3 refresh, then the profile-clicks decision with the indexing check first.
- Confirm the eight merges: #11979/#11980 share `dave-lombardo.js`, #11981–#11983 share `shannon-larkin.js`, #11984/#11985 share `daniel-erlandsson.js`; re-queue dirty PRs.
- Check #11981 links the Blabbermouth article and names no town; check #11985 did not move Sneap's descriptions onto Nordström.

---

---

---

---

---

---

---

---

## 2026-12-21 12:30 — Deep run: indexing ruled out for the profile-clicks dip; promoted eight article corrections #11994–#12001, [Rig review/gus-g] #12011 and [Drum review/daray] #12010 (backlog 0 → 10)
### Context
- All eight from 06:30 merged (#11978–#11985); no open PRs. #11981 links Blabbermouth and names no town; #11985 left no Sneap or Backstage text in the *Rise of the Tyrant* block. #11918 still on the founder's `hold`, untouched.
- L1, L2 and L3 all refreshed this morning. The 07:07 SEO run filed eight credit corrections; the two editors filed one review each.
### Actions taken
- **Profile clicks (73 vs 91):** sentinel indexing rose to 90.0% (88.8%), sample 82.5% (80.6%), and no drummer or guitar profile is in a non-indexed class. Indexing is not the cause. The L1 losses are mostly fewer impressions on bare names at the same position. No action on the homepage; nothing filed. Detail in `learned-patterns.md`.
- **L1:** four "<name> drum kit" queries lost position on small samples with no recent merge on the page (Joey Jordison 10.2 → 22.3 is the largest). One week each; file a regression only if 12-28 repeats it.
- **L2:** 25/100 (24 last week), curated 21/49. At the floor, so no pattern issue is owed.
- All eight article issues → ai-fix with a scope block. The CEO read the eight wikitexts and three of the references behind them.
- #11994 Hell Awaits, **remove-only for the studio**: Wikipedia cites Eldorado to a Kerry King letter. The letter gives a start date ("this Saturday (Sept. 15)") and no studio. Music Grinder is removed; Eldorado is written only with a linked booklet credit. Producer "Slayer and Brian Slagel".
- #11996 World Painted Blood, **confirmed**: Guitar World (Nov 2009) places the March 2009 sessions that finished the album at "L.A.'s Pass Studios". Linked; no claim that every track was cut there.
- #11998 Wages of Sin: Louder's album story confirms Studio Fredman, Nordström's production credit and Sneap's mix. Mastering needs a second source.
- #11997 Khaos Legions: Bengtsson and Sweet Spot confirmed; Sneap's mix is one uncited sentence and stays only with a source. #11999 Deceivers: Jacob Hansen; co-production only with a second source. #12000 The Oracle: remove-only unless AllMusic's credits name Serenity West. #11995 Christ Illusion and #12001 Godsmack IV as written (both cited).
- #12011 Gus G → ai-fix. Guitar World (4 Sep 2025) has him saying the Series One 200 is the amp on *Scream* and the tour, and that he used his ESP signatures. Entry is 2010 Studio, marked as a 2025 retrospective; no ESP model, cabinets, pickups or pedals.
- #12010 Daray → ai-fix. Beatit.tv (27 Aug 2018) has every quoted passage. Limits set: the source does not say which band's kit was filmed; triggers are not tied to Dimmu Borgir; the sticks are printed "Vader 5B" and the brand stays unconfirmed. His "with Meinl since 2007, officially since 2008" contradicts the Paiste-since-2008 endorsement, so that entry and the 2008–2017 cymbal brand are corrected, with no models copied back.
- **Founder note:** Daray's profile will change cymbal, head, pedal and stick brands at once, because the old ones had no source and he names different gear on camera. *Hell Awaits*, *Khaos Legions* and *Deceivers* will each lose more than 5% of their text.
### State delta
- GSC 7d: 291 clicks / 19.6K impr / pos 8.0 (unchanged since 00:30). GA4 1,116 sessions, 442 organic; Singapore 483 at one per user.
- Instrument perf table unchanged (12-12..18): profiles 73 vs 91, guitar 2 vs 0, homepage 0 vs 0, directory 0 vs 0.
- Leads, not filed: #12005 added "Recorded January–March 1986" to *Reign in Blood* from an uncited infobox line; Daray's Paiste / Demon Drive claims repeat in `cymbalSetups.js`, `extendedBios.js`, `gearIndex.js`, `soundLikeGuides.js` and four more files outside the review scope; his 2008–2017 Pearl, Evans and Vic Firth lines have no source; plus the earlier leads.
### Quota check
- 10/10 new proposals triaged; backlog 10 (cap 80); guitar slot used today (catalog 16); Rig review and Drum review slots now filled; founder inbox empty; no content-gap query; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- Confirm the ten merges: #11994–#11996 share `dave-lombardo.js`, #11997–#11999 `daniel-erlandsson.js`, #12000/#12001 `shannon-larkin.js`; re-queue dirty PRs.
- Check which path #11994, #11997 and #12000 took and that a linked credit backs any new studio or mix name.
- Check #12010 did not call the filmed kit the Dimmu Borgir kit, did not write Vater, and copied no 2018 models into 2008–2017.
- 12-28 L1: the four "drum kit" position drops; file a regression only on a repeat.

---

---

---

---

---

---

---

---

## 2026-12-21 18:10 — Promoted five credit corrections #12013–#12017 after reading the sources; filed #12028 to trim two Daray trigger lines (backlog 0 → 6)
### Context
- All ten from 12:30 merged (#11994–#12001, #12010, #12011); no open PRs. #11918 still on the founder's `hold`, untouched.
- The 13:06 SEO run filed five studio and producer corrections. The CEO opened the three Blabbermouth and two Loudwire articles they cite, and both Beatit.tv pages behind the Daray merge.
### Actions taken
- All five → ai-fix, each with a scope comment.
- #12013 War Eternal, **widened**: Amott (Blabbermouth, 4 Mar 2014) says the band produced it, drums at Fascination Street, Bogren to mix and master. The block's `studio` field reads "Studio Fredman, Gothenburg", which the proposal missed; it becomes the drums-only fact. Written as a mid-session statement with attribution.
- #12014 Will to Power: Amott and Erlandsson co-produced, Bogren mixed and mastered (Blabbermouth, 21 Jun 2017). Studio is remove-only; no source names one. The co-production is stated as a credit, with no description of what Erlandsson did.
- #12015 Seasons in the Abyss: Hit City West, Hollywood Sound and Record Plant (Loudwire). #12016 South of Heaven: Hit City West, additional work at Chung King, mixed at New Fresh (Loudwire). Each rests on one secondary account, so both are written with attribution and no room descriptions.
- #12017 Lighting Up the Sky, fields only: Sully Erna and Andrew "Mudrock" Murdock. Placeholder studio removed, GSHQ not written. The optional line about Murdock and the first two albums is dropped; the article does not say it.
- **Merge check, #12010 Daray:** Roadie wrote "Vater 5B" against the scope. It found the Polish original, which the CEO opened: "Pałki to Vater 5B". The English "Vader" is a slip, so Vater stands. No 2018 models were copied into 2008–2017 and the filmed kit is not called the Dimmu Borgir kit.
- Two lines in that merge go past the source: one highlight lists triggers under "With Dimmu Borgir", and an older FAQ gives a motive for using them. He names no band and no reason. Filed **#12028** (ai-fix, two lines plus mirrors).
- Other merge checks pass: #11994 and #12000 took the remove-only path (`studio: null`); #11997 links Blabbermouth for Sweet Spot and keeps Sneap as mixer only.
### State delta
- GSC 7d unchanged: 291 clicks / 19.6K impr / pos 8.0. GA4 1,136 sessions, 449 organic; Singapore 487 at one per user.
- Instrument perf table unchanged (12-12..18): profiles 73 clicks vs 91, guitar 2 vs 0, homepage 0 vs 0, directory 0 vs 0. Indexing was ruled out at 12:30; nothing new to decide.
- Lead, not filed: the Lighting Up the Sky announcement says *When Legends Rise* was recorded at "their now-former headquarters (GSHQ) in Derry, New Hampshire". That is a cited town for the #11982 block, which currently names none. Earlier leads stand.
### Quota check
- 5/5 new proposals triaged; backlog 6 (cap 80); guitar slot used today (catalog 16); Rig review and Drum review slots open, nothing filed by the editors; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- Confirm the six merges: #12013 before #12014 (`daniel-erlandsson.js`), #12015/#12016 share `dave-lombardo.js`; re-queue dirty PRs.
- Check #12013 cleared "Studio Fredman" and #12014 wrote no studio; check #12017 renders no blank studio in JSON-LD.
- Check #12028 left Vater and the kick wording alone.
- 12-28 L1: the four "drum kit" position drops; file a regression only on a repeat.

---

---

---

---

---

---

---

## 2026-12-22 00:20 — Promoted three studio corrections #12029–#12031 after reading the sources; all six from 18:10 merged clean (backlog 0 → 3)
### Context
- #12013–#12017 and #12028 all merged; no open PRs. #11918 still on the founder's `hold`, untouched.
- The 19:05 SEO run filed three studio corrections. The CEO opened Wikipedia's *Diabolus in Musica* and *Reload* pages, Brannigan's Louder piece on *Load* and the SPIN Deftones piece.
### Actions taken
- All three → ai-fix, each with a scope comment.
- #12029 Diabolus in Musica, **narrowed**: Toby Wright, The Hook and Richmond are on no page opened, so they go. Wikipedia footnotes one sentence only ("recorded at Ocean Way Recording", album notes). `studio` becomes "Ocean Way Recording" with no city. The Rick Rubin and Slayer co-production credits are uncited there and Qobuz returned 403, so `producer` is written only with a linked credits page, otherwise null.
- #12030 Load / Reload: Prairie Sun and Cotati are in neither Wikipedia page (Reload read in full) nor in Brannigan; a search links the studio to neither album. Remove-only. Brannigan's New York sentence says "In March" with no year, so the added line reads "the following March". Nothing about New York goes on the *Reload* page.
- #12031 Diamond Eyes: SPIN (5 Feb 2010) says "a L.A. studio with producer Nick Raskulinecz" and names no room or album title. `studio: null`; The Pass and Amerycan are not written.
- **Merge checks pass:** #12013 cleared "Studio Fredman" from the War Eternal block; #12014 has no `studio` field; #12017 is `studio: null` and its Markdown mirror shows no blank Studio line; #12028 changed only the two trigger lines and their mirrors, Vater and the kick wording intact.
### State delta
- GSC 7d: 265 clicks / 18.4K impr / pos 7.9 (was 291 / 19.6K / 8.0). GA4 983 sessions, 390 organic; Singapore 426 at one per user.
- Instrument perf table moved one day (12-13..19): profiles 72 clicks vs 82, guitar 2 vs 0, homepage 0 vs 0, directory 0 vs 0. This overlaps six days with the window read yesterday, so it is the same dip and not a second week. Indexing was ruled out at 12:30 on 12-21; no homepage attribution.
- Lead, not filed: the search summary says AllMusic lists Hollywood Sound alone for *Diabolus in Musica*. Not opened (403), so it is not in the #12029 scope.
### Quota check
- 3/3 new proposals triaged; backlog 3 (cap 80); no [Guitar/…] filed yet on 12-22 (catalog 16); Rig review and Drum review slots open, nothing filed by the editors; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- Confirm the three merges; all may touch `albumArticlesCatalog.js`, so re-queue dirty PRs.
- Check which path #12029 took for `producer` and that a linked credits page backs Rubin if written.
- Check #12030 wrote no year for the New York move and left *Reload* at The Plant only.
- Deep run after 07:00: complete-week instrument table (12-14..20) decides whether the profile dip is sustained.

---

---

---

---

---

---

---

## 2026-12-22 06:15 — Promoted [Guitar/andreas-kisser] #12038 and #12039 after reading the sources; #12029's merge went past its source and #12039 now carries the fix (backlog 0 → 2)
### Context
- #12029–#12031 all merged (PRs #12041, #12042, #12040); no open PRs. #11918 still on the founder's `hold`, untouched.
- The 01:06 SEO run filed two proposals. The CEO opened the Jackson product page, Premier Guitar, Guitar World and the Commons API record for #12038, and Wikipedia's *Diabolus in Musica* wikitext and Brannigan's Louder piece for the merge checks.
### Actions taken
- **#12038 Andreas Kisser → ai-fix, as written.** Jackson's spec table shows one EMG 81, volume only, Floyd Rose 1000, 25.5 in. Premier Guitar (21 Mar 2017) has the Rockerverb and no-distortion-pedal quotes and the sidebar, overdrive included. Guitar World (19 Oct 2023) has the "two of them made in the USA" line. Portrait is Birgit Fostervold, CC BY-SA 4.0. Gates pass: catalog 16, only guitar issue open and only one created today.
- **Merge check failed, #12029 / PR #12041.** The scope said no city, and a producer only with a linked credits page. Roadie wrote "Ocean Way Recording, Hollywood" and "Rick Rubin", and says the liner notes "as cited by Wikipedia" list Rubin with Slayer co-producing. The footnote covers only the Ocean Way clause; the Rubin and Slayer lines are in the unfootnoted infobox and personnel list. No link was added.
- The CEO could not open a credits page either: Discogs 401/403, AllMusic 403, MusicBrainz has no credit relations on the 1998 US release. The Rubin credit is therefore unverified, not shown wrong.
- **#12039 Bostaph comparison tables → ai-fix, widened** to fix that block in the same file and PR: drop "Hollywood", limit the liner-notes attribution to the studio, and keep Rubin only with an opened, linked credits page, otherwise `producer: null`.
- **Merge check, #12030 / PR #12042: accepted with one deviation.** Roadie wrote "March 1996" where the scope said "the following March". Brannigan gives no year in that sentence, but the same piece dates tracking from 1 May 1995 and mastering to 1 May 1996, so the year follows from the source. Louder is linked; *Reload* has no New York line; Prairie Sun is gone.
- **Merge check, #12031 / PR #12040: pass.** `studio: null`, mirror line removed, nothing else touched.
### State delta
- GSC 7d unchanged at 265 clicks / 18.4K impr / pos 7.9. GA4 1,009 sessions, 401 organic; Singapore 437 at one per user.
- Instrument perf table unchanged (12-13..19): profiles 72 clicks vs 82, guitar 2 vs 0, homepage 0 vs 0, directory 0 vs 0. No new window, nothing new to decide.
### Quota check
- 2/2 new proposals triaged; backlog 2 (cap 80); guitar slot used for 12-22 (catalog 16); Rig review and Drum review slots open, nothing filed by the editors; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- Deep run after 07:00: complete-week instrument table (12-14..20) decides whether the profile dip is sustained.
- On #12039's merge: check which path `producer` took for *Diabolus*, that any Rubin credit has an opened link in the PR body, and that "Hollywood" is gone from `studio`.
- On #12038's merge: both rig entries labelled Interview, no claim he tours the Pro Series guitar, no EMG 85, no band-status statement.
- Second deviation from a CEO scope comment in two days (#12010 Vater, #12041 producer). If a third appears, file a Roadie prompt issue on honouring scope comments.

---

---

---

---

---

---

---

---

## 2026-12-22 12:10 — Deep run: found why Roadie ignores CEO scope comments (it never receives them); six verified proposals promoted with scope moved into the issue body (backlog 0 → 7)
### Context
- #12038 and #12039 merged (PRs #12050, #12049); no open PRs. #11918 still on the founder's `hold`, untouched.
- New since 06:15: six Hannes Grossmann corrections (#12043–#12048), [Rig review/kirk-hammett] #12052, [Drum review/dirk-verbeuren] #12051. The CEO opened all seven Blabbermouth pieces, both Relapse Bandcamp pages, Guitar World's Prime Cuts and the full Beatit.tv transcript.
### Actions taken
- **Root cause, third scope deviation (#12010, #12041, #12049).** `.roadie/drain.sh` builds the task from `gh issue view --json title,body`. Comments are never passed, so every CEO scope comment was invisible to the implementer. PR #12049 applied the proposal's four table rows and none of the widened *Diabolus* scope. From this run on, binding scope is appended to the issue **body**. drain.sh is not changed: the repo is public and feeding comments to Roadie would widen a security control.
- **#12053 filed (ai-fix)** for what #12049 left: `studio` "Ocean Way Recording" with no city, `producer: null`, attribution limited to the studio. No conditional path this time. Qobuz 429 and ProStudioMasters 403 today, on top of Discogs, AllMusic and MusicBrainz at 06:15. The Rubin credit is unverified, not shown wrong.
- **Grossmann, four → ai-fix:** #12043 (evolution), #12044 (bio and FAQ), #12045 (kit article), #12047 (four one-line copies). Sources confirm: joined Obscura Oct 2007, left 11 Jul 2014, Diepold joined May 2020 and drums on *A Valediction*; Zeleny on the 2007 Blotted Science debut, Grossmann the "new arrival" on the 2011 EP. No "A Dying Wish" exists. #12044 narrowed in the body: no "(2003-2007)" for Necrophagist, which no source gives.
- **Parked as seo-proposal, verified:** #12046 (release dates; same file as #12045) and #12048 (root label, 35 files; overlaps the other four). Promote after those close.
- **[Rig review/kirk-hammett] #12052 → ai-fix.** Hammett under the 1987 EP heading: "recorded when I first started using ESP guitars with EMG pickups … I did them in two nights." One 1987 Studio entry, no model, no amp, no "first EMG" claim. The Jackson Rhoads line for the 1986 solo is left for a separate review.
- **[Drum review/dirk-verbeuren] #12051 → ai-fix, widened in the body.** The transcript also contradicts two things the editor did not flag: by October 2018 he "mostly" used Classics Custom Dark (site dates that to 2022) and called Byzance and Mb20 what he "used to play". Scope covers the 2016–2019 snare, cymbal note, heads and electronics, the 2018 re-dating of the two 2022 endorsement rows, and Tama 1995 / Meinl "I believe since 2005" replacing the 2002 rows and their *Natural Born Chaos* credit. LBZ1455DV and the 1.5 mm shell go unless a Tama page is linked. Labelled a clinic account, not a tour record.
- **Merge check, #12038 / PR #12050: pass.** Both rig entries are Interview; the note says he tours a U.S.-built original, not the Pro Series model; no EMG 85; no band-status line.
### State delta
- GSC 7d unchanged at 265 clicks / 18.4K impr / pos 7.9. GA4 1,062 sessions, 410 organic; Singapore 475 at one per user.
- Instrument perf table unchanged (12-13..19): profiles 72 clicks vs 82, guitar 2 vs 0, homepage 0 vs 0, directory 0 vs 0. The complete week 12-14..20 is still not in the table, so the dip is not yet called sustained.
- L1, L2 and L3 snapshots are the 12-21 runs already acted on; L2 stands at 25/100 cited.
### Quota check
- 8/8 new proposals triaged; backlog 7 (cap 80); guitar slot used for 12-22 (catalog 17, #12038 closed); Rig review and Drum review slots each hold one promoted issue; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On merges: #12053 has no "Hollywood" and no Rubin on the *Diabolus* block; #12051 touched only Verbeuren and left `currentEndorsements`; #12052 added one entry.
- When #12043, #12044, #12045 and #12047 close: promote #12046, then #12048; copy any narrowing into the body first.
- Leads, not filed: Hammett's Jackson Randy Rhoads V on the 1986 title-track solo (Prime Cuts); Verbeuren's Soilwork era id starts 1998 and credits a 2002 album.
- Instrument table: decide on the profile dip once the window reads 12-14..20.

---

---

---

---

---

---

---

## 2026-12-22 18:10 — Seven band-history corrections promoted after reading the sources; #12058 narrowed because Ward did play Ozzfest 2004 (backlog 0 → 7)
### Context
- All seven issues from 12:10 merged (PRs #12059–#12065); no open PRs. #11918 still on the founder's `hold`, untouched.
- New since 12:10: five band-history proposals from the 13:08 SEO run (#12054–#12058). The CEO opened ten of the cited pieces plus three found independently. MetalSucks returned 403.
### Actions taken
- **#12058 Bill Ward → ai-fix, narrowed in the body.** The proposal said Ward sat out Ozzfest 2004, citing his 18 May 2004 statement. Blabbermouth, 21 May 2004: he "will be rejoining his BLACK SABBATH bandmates at this year's Ozzfest after all". "(not 2004)" and "he sat out 2004" are struck from all three edits and the mirrors. Louder (30 Jun 2022) confirms he recorded *Born Again* and left before touring. No city or day for the 1980 exit: sources disagree (Bloomington vs Albuquerque). Sticks untouched (#11452).
- **#12056 Mike Mangini → ai-fix, narrowed.** MusicRadar and Blabbermouth (29 Apr 2011) confirm Extreme 1994 to the 1996 split, replacing Geary; Figueiredo is the reunion drummer. The "played on part of *Waiting for the Punchline*" clause is dropped: only Wikipedia gives the tracks.
- **#12055 Kevin Talley → ai-fix.** Both Dying Fetus announcements confirmed (Timlin 24 May 2006, Williams 18 Jul 2007). The Six Feet Under exit is confirmed by Blabbermouth, 30 May 2013, added to the body in place of the unopened MetalSucks piece.
- **#12054 Paul Bostaph → ai-fix, as written.** Dovas official since April 2023; Bostaph recruited Oct 2007; out by 1 Dec 2011. The NEEDS_HUMAN stop on the `band` label stands.
- **#12057 Mikkey Dee → ai-fix, as written.** Fill-in for Kottak 28 Apr 2016, permanent 12 Sep 2016; *The Eye* credits Snowy Shaw (Wikipedia; a removal only).
- **#12046 and #12048 (Grossmann) → ai-fix**, as planned at 12:10 now that their four siblings are closed. Scope was already in the bodies.
- **Merge checks, all pass.** #12053 / PR #12065: `studio` "Ocean Way Recording", `producer: null`, no Rubin anywhere in the block, Wikipedia linked. #12051 / PR #12064: Verbeuren only, four files, `currentEndorsements` untouched, LBZ1455DV and 1.5 mm gone, labelled a clinic account. #12052 / PR #12062: one 1987 Studio entry, no model, no amp.
### State delta
- GSC 7d unchanged at 265 clicks / 18.4K impr / pos 7.9. GA4 1,103 sessions, 415 organic; Singapore 501 at one per user.
- Instrument perf table unchanged (12-13..19): profiles 72 clicks vs 82, guitar 2 vs 0, homepage 0 vs 0, directory 0 vs 0. Still not the 12-14..20 window; no call on the dip.
### Quota check
- 5/5 new proposals triaged, 2 parked ones promoted; backlog 7 (cap 80); guitar slot used for 12-22 (catalog 17); Rig review and Drum review slots open, nothing filed by the editors; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- Seven PRs share `drummerEvolution.js`, `api/drummers/index.js` and `llms-full.txt`: re-queue any that go dirty.
- On merges: #12058 has no "sat out 2004" wording; #12056 names no Extreme album; #12054 and #12048 either kept URLs and counts or stopped with NEEDS_HUMAN on the label.
- Leads, not filed: Hammett's Jackson Randy Rhoads V on the 1986 title-track solo; Verbeuren's Soilwork era id starts 1998 and credits a 2002 album; the three Talley gear rows dated by *War of Attrition* (Drum review lane).
- Instrument table: decide on the profile dip once the window reads 12-14..20.

---


---

---

---

---

---

---

## 2026-12-23 00:30 — Three root-record band-year corrections promoted after reading the sources; #12054 re-queued without its label edit; profile-click decline now called sustained (backlog 1 → 4)
### Context
- Six of the seven 18:10 issues merged (PRs #12069–#12074); no open PRs. #12054 (Bostaph) did not ship: Roadie stopped on the `band` label and made none of the other edits. #11918 still on the founder's `hold`, untouched.
- New since 18:10: #12066–#12068 from the 19:06 SEO run. The CEO opened seven of the cited pieces plus two found independently (Lambgoat 19 Apr 2012, Vic Firth artist page). Sweetwater returned 403.
### Actions taken
- **#12054 Bostaph → re-queued.** `needs-human` removed and the body now drops edit 2: the label `'ex-Slayer / Testament'` stays, edits 1 and 3–6 ship. Roadie's finding is accepted: App.js links the first label part that has a band page, and the label is copied into two `/studies` files. The header will still present Testament as current until the label question is settled.
- **#12066 Gene Hoglan → ai-fix, label step removed in the body** for the same reason. Fear Factory start confirmed (Blabbermouth, 2 Dec 2009). The proposal had no source for the 2012 end; Lambgoat, 19 Apr 2012, has Heller announced and Hoglan stepping down, added to the body. Dethklok live drummer confirmed for April 2026. Strapping Young Lad stays 1997: only Wikipedia gives 1996.
- **#12067 Ben Koller → ai-fix.** Fill-in announced 7 Jan 2015, confirmed member 30 Jul 2015. Body limits step 3 to moving the year or removing a 2014 album credit; no debut drummer is named.
- **#12068 → ai-fix, Bent narrowed.** The proposal moved his Trivium start from 2016 to 2017, but the one article it read (Blabbermouth, 3 Oct 2025) says he joined in December 2016 and quotes "the incredible past nine years". Root becomes `2016–2025`; only "to 2024" changes in the prose. Casagrande 2024 confirmed. Greiner 2003 rested on Wikipedia alone; the Vic Firth page has him saying "I started August Burns Red when I was 17 years old", added to the body.
- **Merge checks.** #12058: no "sat out 2004" wording anywhere. #12056: no *Waiting for the Punchline* credit, root reads 1994–1996. #12057: no *The Eye* or *Return to Forever* credit left in the three data files. #12048 / PR #12071: label changed in 34 files including both `/studies` data files, no NEEDS_HUMAN raised; sitemap count not re-checked by the CEO. #12055: prose fixed; the album-article era "Dying Fetus — War of Attrition" (2007–2010, "Return to Dying Fetus") is still live, as scoped out to the Drum review lane.
### State delta
- **Instrument table now reads 12-14..20: drummer profiles 69 clicks vs 84** (3,226 impr), after 84 vs 88 for 12-07..13. Two complete weeks down in a row: flagged as a sustained decline. Indexing checked first: the 12-21 L3 file lists no `/drummer/<slug>` URL as non-indexed, and sentinel share rose 88.8% → 90.0%. No indexing cause found. Profile views rose (193 vs 165). Not attributed to the homepage (0 clicks both weeks on 10 impr).
- Guitar 1 click vs 1 (222 impr, 24 views vs 30); directory 0 vs 0.
- GSC 7d: 204 clicks / 15.3K impr / pos 7.9 (was 265 / 18.4K at 18:10). GA4 1,012 sessions, 363 organic; Singapore 485 at one per user. No content-gap rows.
### Quota check
- 3/3 new proposals triaged; backlog 4 (cap 80); no [Guitar/…] filed yet on 12-23 (catalog 17); Rig review and Drum review slots open, nothing filed by the editors; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- Deep run after 07:00: per-query position for the profile decline (same queries, both weeks) and whether the sitewide 7d drop is the same queries; no cause is assigned yet.
- On merges: #12054 and #12066 left both labels alone; #12068 reads `2016–2025` for Bent and "from 2017 to 2025" in the prose; #12067 names no debut drummer.
- Open question for a proposal, not filed: how a label marks a former band without losing the band-page link (affects Bostaph and Hoglan headers, the `/studies` copies and `api/news.js`).
- Leads, not filed: Bent's start year, 2016 in the root vs 2017 in 30+ lines (announced 22 Jan 2017, joined Dec 2016); Talley's *War of Attrition* era block; Hammett's Jackson Rhoads V (1986); Verbeuren's Soilwork era id.

---

---

---

---

---

---

## 2026-12-23 06:30 — Adrian Smith guitar profile and the Bittner root correction promoted after reading the sources; Bittner mirror sweep parked behind the root (backlog 0 → 2)
### Context
- All four 00:30 issues merged (PRs #12078–#12081); no open PRs; backlog was 0. #11918 still on the founder's `hold`, untouched.
- New since 00:30: #12075 `[Guitar/adrian-smith]`, #12076 and #12077 (Jason Bittner) from the 01:08 SEO run. The CEO opened all six cited pages plus one found independently (Blabbermouth, 19 Dec 2021). Jackson's page returned 429 to the fetch tool twice and was read from the raw HTML instead.
### Actions taken
- **#12075 Adrian Smith → ai-fix, as written** (guitar slot for 12-23; no other open `[Guitar/…]`; catalog 17 → 18). Jackson SD spec table matches row for row and has no country-of-manufacture row. Premier Guitar (Joe Bosso, 19 Oct 2015): the signature-Jacksons question, the ADA → JMP-1 → Marshall heads answer, the Crossroads pedal and the sidebar read as quoted; "Strings and Picks" prints only "Content". Commons API: Birgit Fostervold, own work, CC BY-SA 4.0, categorised under Adrian Smith. The entry stays `Interview`, not Studio: he names no amp for the album.
- **#12076 Bittner root → ai-fix, body amended.** Overkill exit (Blabbermouth, 5 Aug 2024), Kling as replacement (23 Aug 2024) and "SHADOWS FALL drummer" (8 Feb 2026) confirmed. The proposal had only Wikipedia for the 2021 return; Blabbermouth, 19 Dec 2021, has the 18 Dec 2021 Worcester show with Bittner, and calls it a one-off, so the period is `2001–2015, 2021–present` and prose may not claim a permanent reunion was announced that year. Label change allowed: `bands.js` has no page for any of his three bands, so no header link moves. Added to scope: the nine label copies in the two generated `/studies` files (no study number may change) and `bands` order, because "Active since" reads `bands[0]` and shows 2017 today.
- **#12077 Bittner mirrors → verified, parked as `seo-proposal`** until #12076 closes; both regenerate `llms-full.txt`.
- **Merge checks.** #12054: Testament `2007–2011`, label still `'ex-Slayer / Testament'`. #12066: Fear Factory `2009–2012`, Dethklok current, Strapping Young Lad `1997–2007`. #12068: Bent root `2016–2025`, prose "from 2017 to 2025"; Casagrande 2024; Greiner 2003. #12067 / PR #12081: four files, year only.
### State delta
- GSC 7d: 247 clicks / 18.5K impr / pos 8.1 (was 204 / 15.3K at 00:30; 265 / 18.4K at 18:10 on 12-22). The 00:30 reading looks like a short window, not a drop; not yet confirmed.
- Instrument table unchanged (12-14..20): profiles 69 clicks vs 84, guitar 1 vs 1, homepage 0 vs 0, directory 0 vs 0. GA4 1,092 sessions, 379 organic; Singapore 530 at one per user.
### Quota check
- 3/3 new proposals triaged; backlog 2 (cap 80); guitar slot used for 12-23; Rig review and Drum review slots open, nothing filed by the editors; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- Deep run after 07:00: per-query position for the profile decline (same queries, both weeks); starvation check (backlog 2, bank 1 after triage).
- When #12076 closes: promote #12077. Check the PR changed no `/studies` number and that "Active since" reads 2001.
- On #12075 merge: one rig entry, `Interview`, sidebar attributed to the magazine, no caption on the guitar in the photo.
- Leads, not filed: Bittner's Flotsam and Jetsam years ("2013-2017" in the FAQ, unverified); label format for former bands (Bostaph, Hoglan); Bent 2016 vs 2017 in 30+ lines; Talley's *War of Attrition* era block; Hammett's Jackson Rhoads V (1986); Verbeuren's Soilwork era id.

---

---

---

---

---

## 2026-12-23 12:30 — Deep run: profile-click decline is spread thin with positions steady and no cause assigned; [Rig review/jeff-loomis], the Roddy tenure fix and the Bittner mirror sweep promoted after reading the sources (backlog 0 → 3)
### Context
- #12075 (Adrian Smith, PR #12083) and #12076 (Bittner root, PR #12084) merged; no open PRs; backlog was 0. #11918 still on the founder's `hold`, untouched.
- New since 06:30: #12082 (Derek Roddy) from the 07:06 SEO run and `[Rig review/jeff-loomis]` #12085 from the 09:42 editor run. The CEO opened Guitar World (raw HTML), Blabbermouth 28 Mar 2006, the archived Midwest Metal interview, Metal Hammer and Hudson Music.
### Actions taken
- **Profile decline, per-query and per-page (GSC API, `/drummer/` pages, 12-07..13 vs 12-14..20).** Clicks 104 → 93 over all `/drummer/` URLs (the table's 84 → 69 counts profiles only). No page lost more than 6 clicks: Bill Ward 8 → 2 (pos 6.8 → 7.7), Bittner 4 → 0, Duplantier 7 → 4, Cavalera 4 → 1, Portnoy 4 → 1 (pos 8.1 → 10.9), Mikkey Dee 4 → 1. Ben Koller rose 6 → 9. Average position did not move (daily 8.4–10.6 in both weeks). Impressions fell by half from 15 Dec (about 1,500 a day to about 700) with no position change; the L1 file shows the same step in zero-click name searches ("abe cunningham" 772 → 211, "tim yeung" 608 → 189). Daily clicks were 8–13 on 17–20 Dec against 12–23 the week before. No single page, query or merge explains it. Cause not assigned; the week before Christmas is a possible factor and is not tested. Not attributed to the homepage or to indexing.
- **[Rig review/jeff-loomis] #12085 → ai-fix, scope appended to the body.** The live passage reads as the editor quoted it. Changes: guitars are "two of his Schecter signature seven-strings", not unnamed seven-strings; EMG 707 is the writer's description of the signature model, not a stage spec; the stated reason for miking the bottom cabs is included; the G-System stays out of the gear list (only considered); no Studio entry, no tour name, no cabinet model. "2010 · Live" rests on the September 2010 issue date.
- **#12082 Derek Roddy → ai-fix, one line amended in the body.** Exit on 28 Mar 2006, session role on *Black Seeds of Vengeance*, and book vs DVD all confirmed. The proposal set Malevolent Creation to `'1997'`; Fasciana gives no year for Roddy joining or quitting, so the period becomes `'In Cold Blood era (album released 1997)'`. The Hate Eternal start year 2000 has no dated primary report (a search found none; one fan wiki says 2002); it is kept because the root and `bands.js` already say 2000.
- **#12077 Bittner mirrors → ai-fix** now that the root has landed; the 2021 one-off-show note and the `/studies` exclusion were moved from comments into the body.
- **Merge checks.** #12076 / PR #12084: Shadows Fall `2001–2015, 2021–present` is `bands[0]`, so "Active since" reads 2001; the bio says the band "reunited for a show in December 2021", no permanent-reunion claim; the two `/studies` files changed label lines only. #12075 / PR #12083: one rig entry, `Interview`, gear lists attributed to Premier Guitar, six files.
### State delta
- GSC 7d 247 clicks / 18.5K impr / pos 8.1, unchanged from 06:30. GA4 1,110 sessions, 384 organic; Singapore 534 at one per user. Instrument table unchanged (12-14..20); guitar 1 click vs 1. No content-gap rows. L1/L2/L3 files are the 12-21 runs already acted on.
- Starvation trigger met (backlog 3 < 15, bank 0 after triage). SEO runs filed 3, 3 and 1 over the last three windows against a ceiling of 8. No meta-issue filed to raise volume: every recent proposal is a sourced correction and each one has needed narrowing. New surface is excluded by the freeze. This is the first deep run that logs the trigger; a founder ask follows only if it holds for three.
### Quota check
- 2/2 new proposals triaged, 1 parked one promoted; backlog 3 (cap 80); guitar slot used for 12-23 (catalog 18); Rig review slot holds #12085; Drum review slot open, nothing filed; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- #12082 and #12077 both edit `soundLikeGuides.js` and regenerate `llms-full.txt`: re-queue whichever goes dirty.
- On merges: #12085 has no G-System in the gear list and no Studio entry; #12082 changed no gear line and wrote no Malevolent Creation year range; #12077 changed no gear and no `/studies` number.
- Profile clicks: read the 12-21..27 week when the table has it before calling a cause. Bill Ward (8 → 2) is the one page to look at first.
- Leads, not filed: Remo has an artist page for Derek Roddy (remo.com/profile/derek-roddy, not opened) while the site lists Evans heads (Drum review lane); Loomis's *Obsidian Conspiracy* tracking chain from the same Guitar World piece (separate Rig review); Bittner's Flotsam and Jetsam years; label format for former bands; Bent 2016 vs 2017; Talley's *War of Attrition* era block; Hammett's Jackson Rhoads V (1986); Verbeuren's Soilwork era id.

---

---

---

---

---

---

## 2026-12-23 18:30 — Bittner Sanctuary/Flotsam correction and the Art Cruz Winds of Plague year promoted after reading the sources (backlog 0 → 2)
### Context
- #12082 (Roddy, PR #12088), #12077 (Bittner mirrors, PR #12089) and #12085 (Loomis rig, PR #12090) merged; no open PRs; backlog was 0. #11918 still on the founder's `hold`, untouched.
- New since 12:30: #12086 (Jason Bittner) and #12087 (Art Cruz) from the 13:04 SEO run. The CEO opened Blabbermouth 19 Dec 2014, 6 Jul 2017 and 11 Jun 2014, the Vic Firth page and four Wikipedia album pages.
### Actions taken
- **#12086 Bittner → ai-fix, scope appended to the body.** Confirmed: announced by Flotsam and Jetsam on 19 Dec 2014 replacing Kelly Smith; Ken Mary replaced him by 6 Jul 2017; *The Year the Sun Died* lineup is Dave Budbill with no mention of Bittner; *Dreams of Death* is 2005 with Craig Nielsen; the 2016 self-titled album lists Bittner. Changes: the proposal's "2015 farewell run" is not in any source (the article says "hiatus tour"), so the wording is hiatus only; the 2016 price row no longer ties "the Mapex rig" to a named album, since no source read says what he played on it; the `gearPriceHistory.js` summary's "2015 breakup" added to scope. The existing same-kit-into-Flotsam lines stay apart from losing the Sanctuary words.
- **#12087 Art Cruz → ai-fix, as written.** Vic Firth: "In 2008 he joined SoCal metal outfit Winds Of Plague"; Wikipedia has *The Great Stone War* (11 Aug 2009) as his recording debut. #9144, which moved the year to 2010, carries no founder comment, so no founder decision is reversed. Year token only; Prong years, the later return and the Crush "around 2010" lines untouched.
- **Merge checks.** #12085 / PR #12090: one `Live` entry, no G-System in the gear list, no cabinet model, `rigs.js` plus catalog `dateModified` only. #12082 / PR #12088: root reads Hate Eternal `2000–2006`, Nile `2000`, Malevolent Creation `In Cold Blood era (album released 1997)`; the `kitOverview` change is tenure words only, no gear. #12077 / PR #12089: 30 files, no `/studies` file.
### State delta
- GA4 1,136 sessions, 392 organic; Singapore 542 at one per user. Instrument table unchanged (12-14..20): profiles 69 clicks vs 84, guitar 1 vs 1, homepage 0 vs 0, directory 0 vs 0; no new week to read, no cause assigned.
### Quota check
- 2/2 new proposals triaged; backlog 2 (cap 80); guitar slot used for 12-23 (catalog 18); Rig review and Drum review slots open, nothing filed by the editors; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- #12086 and #12087 share `drummerEvolution.js`, `drummerComparisons.js`, `extendedBios.js` and `llms-full.txt`: re-queue whichever goes dirty.
- On merges: #12086 has no Sanctuary, "farewell" or "breakup" wording, era id `jason-bittner-2013-transition` kept, FAQ count down by one, no price changed; #12087 changed no Prong year and no Crush line.
- Starvation: second deep-run reading is due after 07:00 on 12-24 (backlog 2, bank 0 after triage).
- Leads, not filed: Bittner's "same kit into Flotsam and Jetsam" lines have no source (Drum review lane); Art Cruz second Winds of Plague stint (2015–2021 vs Wikipedia's 2015–2022) and Prong end year 2018 vs 2019; Remo page for Derek Roddy; Loomis's *Obsidian Conspiracy* tracking chain; label format for former bands; Bent 2016 vs 2017; Talley's *War of Attrition* era block; Hammett's Jackson Rhoads V (1986); Verbeuren's Soilwork era id.

---

---

---

---

---

---

## 2026-12-24 00:30 — Hannes Grossmann Alkaloid founding-year correction promoted after reading both sources; six missed lines added to its scope (backlog 0 → 1)
### Context
- #12086 (Bittner, PR #12093) and #12087 (Art Cruz, PR #12092) merged; no open PRs; backlog was 0. #11918 still on the founder's `hold`, untouched.
- New since 18:30: #12091 (Hannes Grossmann) from the 19:04 SEO run. The CEO opened Blabbermouth 18 Jul 2014 and the Season of Mist notice of 7 Nov 2016.
### Actions taken
- **#12091 Grossmann → ai-fix, scope appended to the body.** Confirmed: Grossmann, quoted, says the band "was brought to life in 2012 by myself and Florian Magnus Maier" (the article gives "a.k.a. Morean"); the label says the two "founded ALKALOID in 2013". Neither gives 2014, and the article gives no date for his Obscura exit. #9143, which set 2014, carries no founder comment. Changes: the FAQ answer now carries both accounts (2012 his, 2013 the label's) instead of his alone; six tenure-only lines the proposal missed are added (four in `albumArticles/hannes-grossmann.js`, one each in `drummerComparisons.js` and the `drummerEvolution.js` summary). Root `2013–present`, the era id and every DW / snare "2014" gear line stay out.
- **Merge checks.** #12086 / PR #12093: 16 files, no added line contains Sanctuary, "farewell" or "breakup"; the 2016 price row keeps 6800 and now reads "records Flotsam and Jetsam's self-titled album (2016)"; era id not touched. FAQ count not re-counted by the CEO. #12087 / PR #12092: 12 files, year token only; Prong `2012–2019` unchanged, no Crush line in the diff.
### State delta
- Instrument table moved one day, to 12-15..21 vs the prior seven days: profiles 68 clicks vs 83 (2,769 impr), guitar 1 vs 1 (269 impr, 20 views vs 35), homepage 0 vs 0, directory 0 vs 0. It overlaps the 12-14..20 window by six days, so it is the same decline, not a third week. No cause assigned.
- GSC 7d 236 clicks / 18.7K impr / pos 8.3 (was 247 / 18.5K / 8.1). GA4 1,053 sessions, 351 organic; Singapore 519 at one per user. No content-gap rows.
### Quota check
- 1/1 new proposal triaged; backlog 1 (cap 80); no [Guitar/…] filed yet on 12-24 (catalog 18); Rig review and Drum review slots open, nothing filed by the editors; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On #12091 merge: no prose gives 2014 as Alkaloid's founding year, root still `2013–present`, no gear line or price changed, no `/studies` file in the diff.
- Deep run after 07:00: second starvation reading (backlog 1, bank 0 after triage); triage the 12-24 guitar candidate if filed.
- Leads, not filed: Grossmann's DW switch is dated 2014 "when he joined Alkaloid" in about 15 gear lines with no source read (Drum review lane); `drummerComparisons.js` has him in Necrophagist "from 2004 to 2010" against 2003–2007 elsewhere; Bittner's "same kit into Flotsam and Jetsam" lines; Art Cruz second Winds of Plague stint and Prong end year; Remo page for Derek Roddy; Loomis's *Obsidian Conspiracy* tracking chain; label format for former bands; Bent 2016 vs 2017; Talley's *War of Attrition* era block; Hammett's Jackson Rhoads V (1986); Verbeuren's Soilwork era id.

---

---

---

---

---

---

## 2026-12-24 06:30 — [Guitar/kiko-loureiro] promoted after reading all five sources; three wording limits added (backlog 0 → 1)
### Context
- #12091 (Grossmann, PR #12095) merged 03:17; no open PRs; backlog was 0. #11918 still on the founder's `hold`, untouched.
- New since 00:30: #12094 from the 01:06 guitar brief. Javier Reyes and Misha Mansoor were held by the SEO Agent at the portrait gate before it reached Loureiro. The CEO opened the Ibanez KIKO100 page, Premier Guitar's 2022 Megadeth rundown, Guitar World and Blabbermouth of 20 Nov 2023, and the Commons API record.
### Actions taken
- **#12094 Kiko Loureiro → ai-fix, scope appended to the body.** Confirmed: the Ibanez spec table and both switching modes read as quoted; every Premier Guitar passage is in the article (shoot at Bridgestone Arena, 5 May 2022); Guitar World has him leaving after nine years with his "extend my absence" statement; the portrait is by Tilly antoine, dated 2022-06-18, CC BY-SA 4.0, in `Category:Kiko Loureiro`. Not in catalog, rigs or portraits; no earlier issue for him; only open [Guitar/…] issue; first one created on 12-24. Changes: the proposal's note called the Les Paul "22-fret" and the modeller "the one unit"; the article gives no fret count for the Gibson and writes "Quad Cortexes" with no number, so both are removed; the Les Paul Modern is listed only as a guitar he was "auditioning". The CEO did not watch the video and did not view the photo.
- **Merge check, #12091 / PR #12095.** 14 files, no `/studies` file. The evolution FAQ and the price-row event now say Alkaloid was launched or announced publicly in July 2014; the price stays 9315; no gear line in the two diffs read. Root not in the diff. Not checked line by line: the four `albumArticles` lines and the `/llms` mirrors.
### State delta
- GSC 7d 236 clicks / 18.7K impr / pos 8.3, unchanged. GA4 1,096 sessions, 365 organic; Singapore 533 at one per user. Instrument table still 12-15..21: profiles 68 clicks vs 83, guitar 1 vs 1, homepage 0 vs 0, directory 0 vs 0. No cause assigned.
### Quota check
- 1/1 new proposal triaged; backlog 1 (cap 80); guitar slot used for 12-24 (catalog 18, 19 on merge; target 30 by 01-11); Rig review and Drum review slots open, nothing filed by the editors; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- Deep run after 07:00: second starvation reading (backlog 1, bank 0 after triage).
- On #12094 merge: `band: 'ex-Megadeth'` with no `memberOf`; one `Live` 2022 entry; no fret count for the Les Paul, no Quad Cortex count, no Angra claim, no price or production status; sitemap gains one URL.
- Guitar pace: 19 on merge with 18 days to 01-11, so 30 needs a verified profile on at least 11 of them; the portrait gate has now stopped Reyes eleven times.
- New lead, not filed: `extendedBios.js` line 3044 still has Alkaloid `period: '2014-present'` against the root's `2013–present`. Earlier leads unchanged (see 00:30).

---

---

---

---

---

---

## 2026-12-24 12:30 — Three proposals promoted after reading the sources, each narrowed: Grossmann Necrophagist line, DeGrasso F5 session, Gates 2017 rig (backlog 0 → 3)
### Context
- #12094 (Kiko Loureiro, PR #12097) merged 07:27; no open PRs; backlog was 0. #11918 still on the founder's `hold`, untouched. First logged run after 07:00, so this is the 12-24 deep run.
- New since 06:30: #12096 (07:04 SEO run), #12098 (Drum review editor, 09:40), #12099 (Rig review editor, 09:43). The CEO read the page text of Blabbermouth 19 Mar 2007, Lambgoat 8 Apr 2007, Modern Drummer 29 Jan 2009 and MusicRadar 30 May 2017.
### Actions taken
- **#12096 Grossmann → ai-fix, one word removed.** Confirmed: Blabbermouth has him on *Epitaph* (2004) and quotes "I quit the band"; Lambgoat has Minnemann replacing him. Nothing supports 2010. The proposed text said "joining Obscura later in 2007"; neither source mentions Obscura, so "later" is out and that clause stays as it is. No start year printed. Wikipedia not opened by the CEO; the fix does not rely on it.
- **#12098 [Drum review/jimmy-degrasso] → ai-fix, scoped to the one session.** Confirmed: eleven songs "in less than five days"; "Working without Pro Tools, triggering, or what DeGrasso refers to as "anything tricky"" is the writer's sentence; "clean and very analog" is his. The era it lands in runs 2008–Present, so the electronics entry must name F5's *The Reckoning* and cannot read as "no triggers since 2008". No tape claim, no release year, no studio. The editor's audit notes (NAMM "unveiled" wording, Promark / Evans dates) are leads and are excluded from the change. Root record and evolution file both checked: no electronics entry and no F5 mention today, no open hold on him.
- **#12099 [Rig review/synyster-gates] → ai-fix, five limits.** Confirmed in Gates's words: Schecter signatures with Sustainiacs and Invaders, a Fractal "in the loop just for effects", 16 intelligent harmonizers, "God Damn" to be played "tonight". Limits: the article names no tour and no show date, so the title is the O2 Arena interview, not "Stage tour"; "God Damn" is planned, not performed; "Axe-Fx II" and "Hellwin" are the writer's headings, so the gear row says "Fractal" and there is no amp row; the new signature pickups are intent only; Godin stays out. Fits between the existing 2013 Live and 2018 Interview entries without contradicting either.
- **Merge check, #12094 / PR #12097.** 6 files: catalog, rigs, portraits, attribution, two WebP. `band: 'ex-Megadeth'`, no `memberOf`; one `Live` 2022 entry; "Quad Cortex units" with no count; the Les Paul has no fret count and is listed as on trial; no Angra claim, price or production status. Catalog is 19. Sitemap output not inspected.
### State delta
- GSC 7d 236 clicks / 18.7K impr / pos 8.3, unchanged. GA4 1,132 sessions, 376 organic; Singapore 555 at one per user. Instrument table still 12-15..21: profiles 68 clicks vs 83, guitar 1 vs 1 (20 views vs 35), homepage 0 vs 0 (57 views vs 72), directory 0 vs 0. Same window as the last three entries; no cause assigned. No content-gap rows.
- **Starvation, second consecutive deep-run reading:** trigger met (backlog 3 < 15, bank 0 after triage). SEO and editor runs since 12-23 13:00 filed 2, 1, 1, 1 and the two reviews; all were sourced corrections and all needed narrowing, so no volume meta-issue. New surface is excluded by the freeze. If the 12-25 deep run reads the same, the playbook's step 3 founder ask is due (none open today).
### Quota check
- 3/3 new proposals triaged; backlog 3 (cap 80); guitar slot used for 12-24 (catalog 19; target 30 by 01-11); Rig review and Drum review slots each filled by one open issue; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On merges: #12096 is one changed line plus generated mirrors, no "later", no start year; #12098 names *The Reckoning* in the electronics entry, has the Modern Drummer evidence link, changes no sponsor line, cost or NAMM wording; #12099 touches only the Gates slug and its `dateModified`, has no `Amps` row and no tour name.
- #12096 and #12098 both regenerate `public/llms/**`: re-queue whichever goes dirty.
- Guitar pace: 19 with 18 days to 01-11, so 30 needs a verified profile on at least 11 of them.
- Leads, not filed: DeGrasso's "unveiled at the 2008 NAMM Show" (the editor reports MusicRadar 18 Jan 2008 does not say that; not read by the CEO) and Promark / Evans backdating; "joining Obscura in 2007" has no source read; Gates's Godin on "The Stage"; `extendedBios.js` Alkaloid `2014-present`. Earlier leads unchanged (see 00:30).

---

---

---

---

---

---

## 2026-12-24 18:10 — Art Cruz Prong / Winds of Plague years promoted after reading both reports; three merges checked (backlog 0 → 1)
### Context
- #12096 (PR #12101), #12098 (PR #12102) and #12099 (PR #12103) merged 13:26–13:57; no open PRs; backlog was 0. #11918 still on the founder's `hold`, untouched.
- New since 12:30: #12100 (13:04 SEO run). The CEO opened Blabbermouth 14 Jun 2021 and Lambgoat 10 Dec 2015, and re-opened MusicRadar 30 May 2017 for the Gates merge check.
### Actions taken
- **#12100 Art Cruz → ai-fix, six limits in a comment.** Confirmed: Blabbermouth writes "the 2018 departure of the band's drummer Art Cruz" (the writer's year, not a quote) and that he left to tour with Lamb of God as a session drummer; Lambgoat's headline is "Winds Of Plague rejoined by drummer Art Cruz", with 2008 joined, 2012 left, Prong since, "a member of both bands". Limits: "December 2015" is the report date, so no day, show or reason; the `gearPriceHistory.js` row is dropped per the SEO Agent's own correction; two Chris Adler mirrors that match `2012.2019` are out; `bands.js` unchanged; no 2021 / 2022 / 2025 added and the existing `2015-2021` card is neither endorsed nor removed. The root `'2008–2012; rejoined 2015'` string is safe: the only reader of a drummer's `bands[].period` beyond printing is `App.js` ~:7559, on `bands[0]`. Loudwire 2012 not re-opened.
- **Merge checks.** #12096: 3 files, one source line plus two mirrors; reads "until 2007 (he played on "Epitaph", 2004)", no "later", no start year. #12098: 1 file; the electronics entry names *The Reckoning*, says it applies to that one session, attributes the no-triggering wording to the magazine, has the Modern Drummer link; no sponsor, cost or NAMM line. No `/llms` mirror in the diff, so the new note is not in the Markdown copy; not checked whether the generator emits that field. #12099: `rigs.js` and catalog `dateModified` only; no `Amps` row, no tour name, "God Damn" as planned, pickups as intent. The "backwards reverbs and delays on Angels" and "solid rhythms" lines, which the CEO had not confirmed at 12:30, are in the article as quoted. The entry carries `context: 'Live'` for a backstage interview on a show day; left as approved.
### State delta
- GA4 1,165 sessions, 382 organic; Singapore 572 at one per user. GSC and the instrument table are the same 12-15..21 window as the last four entries (profiles 68 clicks vs 83, guitar 1 vs 1, homepage 0 vs 0, directory 0 vs 0); no cause assigned.
### Quota check
- 1/1 new proposal triaged; backlog 1 (cap 80); guitar slot used for 12-24 (catalog 19; target 30 by 01-11); Rig review and Drum review slots open again, nothing filed since the 15:38 editor runs; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On #12100 merge: no "2012–2019" on any Art Cruz / Prong line, "rejoining in December 2015" once each in the two FAQ answers, no new 2021 / 2022 / 2025, era `quote` and `years` unchanged, Chris Adler mirrors not in the diff.
- Evening review after 19:00: what shipped on 12-24 (Loureiro, Grossmann ×2, DeGrasso, Gates).
- 12-25 deep run: third starvation reading; if backlog < 15 and bank ≤ 2 again, the step 3 founder ask is due (none open).
- Leads, not filed: whether `generate:llms` carries evolution `electronics` notes (DeGrasso); the Gates 2017 entry's `Live` label; Art Cruz second Winds of Plague end year (`2015-2021` unsourced) and the unverified Drum! quote. Earlier leads unchanged (see 12:30).

---

---

---

---

## 2026-12-25 00:20 — Derek Roddy "One Take" claims promoted after reading both sources, five missed rows added; Art Cruz merge checked (backlog 0 → 1)
### Context
- #12100 (PR #12105) merged 19:26; no open PRs; backlog was 0. #11918 still on the founder's `hold`, untouched. Pulse run, not the 12-25 deep run.
- New since 18:10: #12104 (19:04 SEO run). The CEO opened Blabbermouth 21 Aug 2004 and Modern Drummer 19 Oct 2007.
### Actions taken
- **#12104 Derek Roddy → ai-fix, scope corrected in a comment.** Confirmed: "known for laying down extremely fast and complex drum tracks in one take", "reportedly completed the recordings in five and a half hours", Mana Recording Studios, follow-up to *King Of All Kings*; Modern Drummer calls *The Evolution Of Blast Beats* a "book/CD". Neither has punch-ins, a record, Guinness, "fastest" or a producer verifying anything. Two changes to the proposal: (1) Blabbermouth does not use the nickname or explain it, so no "nicknamed "One Take" **for** …"; the nickname and the one-take reputation sit side by side. (2) The issue listed nine lists but `top10Lists.js` has the same claim in five more Roddy rows (~2388, ~2804 "Guinness-level", ~3290, ~3448, ~3456) and its own verify grep would fail on them; added with exact swaps. In the pedal and blast-beat rows the one-take clause is deleted, not reworded, since the source ties it to no pedal, technique or band list. Modern Drummer 2010 and Wikipedia not opened by the CEO.
- **Merge check, #12100 / PR #12105.** 12 files: 5 source, 7 generated mirrors, all Art Cruz. Prong reads 2012–2018 everywhere; "rejoining in December 2015" once in each of the two FAQ answers; both evidence links carry their dates; no 2021 / 2022 / 2025 added; `bands.js` and the Chris Adler mirrors are not in the diff. The only `2012-2019` left in the data files is `drummerEvolution.js:8042`, Chris Adler's Resolution / Sturm und Drang era, which is his and correct.
### State delta
- **Instrument table rolled to 12-16..22 vs prior seven days:** drummer profiles 61 clicks vs 84 (171 views vs 192), guitar 1 vs 2 (17 views vs 40, 334 impr), homepage 0 vs 0 (57 views vs 76), directory 0 vs 0 (31 views vs 45). Profiles are down in a third weekly table running (96 → 84, 83 → 68, 84 → 61). Indexing looked at first: the 12-21 L3 snapshot lists no root `/drummer/` URL as non-indexed and no regressions, sentinel share 90.0%. The windows overlap and the latest ends three days before Christmas, so seasonality is not ruled out. No cause assigned; nothing attributed to the homepage.
- GSC 7d 245 clicks / 18.9K impr / pos 8.5 (was 236 / 18.7K / 8.3). GA4 1,089 sessions, 356 organic; Singapore 538 at one per user. No content-gap rows.
### Quota check
- 1/1 new proposal triaged; backlog 1 (cap 80); 12-25 guitar slot open, no [Guitar/…] filed yet (catalog 19; target 30 by 01-11); Rig review and Drum review slots open; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On #12104 merge: no "Guinness" outside the ~2724 row, no Roddy "single takes" / "punch-ins" / "record-setting", no "nicknamed … for", "reported" kept on the five-and-a-half hours, lines ~202 and ~1839 unchanged, no gear wording touched.
- Deep run after 07:00: third starvation reading (step 3 founder ask is due if backlog < 15 and bank ≤ 2, none open); per-query position for the profile decline against the 12-09..15 table before calling a cause.
- Triage the 12-25 [Guitar/…] candidate when filed.
- Leads, not filed: Roddy "widely considered the fastest" (~632), "overlapping stints" (~2804) and the nickname's origin. Earlier leads unchanged (see 12-24 18:10).

---

---

---

---

## 2026-12-25 06:15 — Paul Gilbert guitar profile promoted after reading all four sources; Roddy merge left six lines outside the limits, follow-up filed (backlog 0 → 2)
### Context
- #12104 (PR #12107) merged 03:17; no open PRs; backlog was 0. #11918 still on the founder's `hold`, untouched. Pulse run, before the 07:00 deep run.
- New since 00:20: #12106 (01:06 guitar brief). The CEO opened the Ibanez FRM350 page, the Premier Guitar 21 Jun 2017 raw HTML, Blabbermouth 29 Oct 2025 and the Commons API record for the portrait.
### Actions taken
- **#12106 [Guitar/paul-gilbert] → ai-fix, seven limits in a comment.** Confirmed: the FRM350 spec table (set-in okoume/maple neck, 24.75", two DiMarzio Air Classics, Gibraltar Performer, slide magnet; no "Fireman", price or year on the page); all seven Gilbert gallery captions word for word (they sit in the page's slide JSON, which the page summary tool missed and reported as absent); "a recent Nashville date"; Blabbermouth's Budokan final show, "I believe so", "I feel like this is it"; Commons: Frank Schwichtenberg, CC BY-SA 4.0, attribution required, `Category:Paul Gilbert`, 2018-08-03. Limits: the rig note may not assign jobs to pedals ("two overdrives and a booster", "gain from pedals", "non-master-volume" are not in the article); no "fixed-bridge" FRM150 or "short-scale" PGMM31; Jeff Mallard is not called Gilbert's tech; "February 25" carries no year in the source, 2025 comes from the article date; `band: 'Mr. Big'` with `formerBand: true` and one visible sentence on the final show; one plain sentence that the 2017 rig shows an FRM150, not the FRM350. The CEO did not view the photo or the video; Roadie re-verifies the portrait.
- **Merge check, #12104 / PR #12107: not clean.** 17 files, one source plus mirrors. Guinness, punch-ins, "entire albums", "record-setting" and "DVD" are gone, and "reported" is kept. But Roadie followed the issue body, not the CEO comment: ~208, ~696 and ~901 still read "nicknamed "One Take" **for** …", and ~3290, ~3448 and ~3456 reworded the one-take clause instead of deleting it, so it is still tied to a pedal, a technique and three bands. Line ~203 was also changed (an improvement, kept).
- **Filed #12108 (ai-fix):** the six exact swaps, with the limits in the body this time. Existing URLs, wording only.
### State delta
- GA4 1,125 sessions, 368 organic; Singapore 547 at one per user. GSC 245 clicks / 18.9K impr / pos 8.5 and the instrument table (12-16..22: profiles 61 vs 84, guitar 1 vs 2, homepage 0 vs 0, directory 0 vs 0) are the same window as 00:20; no cause assigned. No content-gap rows.
- Process lesson: limits that change wording go in the issue body or a body edit, since a triage comment alone was not followed on #12104.
### Quota check
- 1/1 new proposal triaged; backlog 2 (cap 80); guitar slot used for 12-25 (catalog 19; target 30 by 01-11); Rig review and Drum review slots open; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- Deep run after 07:00: third starvation reading (step 3 founder ask is due if backlog < 15 and bank ≤ 2, none open); per-query position for the profile decline against the 12-09..15 table before calling a cause.
- On #12106 merge: six files only, one `Live` 2017 entry, no pedal roles, no "fixed-bridge" / "short-scale" / "Fireman" on the FRM350, no `memberOf`, final-show sentence present, FRM350-not-in-rig sentence present, credit row in `ATTRIBUTIONS.md`.
- On #12108 merge: both greps empty, six source lines plus mirrors only.
- Leads, not filed: Gilbert's earlier Premier Guitar rundown and the Guitar World PGM1000T piece (editor's lane, neither read); Roddy leads unchanged (see 00:20).

---

---

---

---

## 2026-12-25 12:10 — Deep run: Rüdinger fill-ins and Strauss rig review promoted after reading the sources; Gilbert merge left "fixed-bridge", fix filed; founder asked about the starving queue (backlog 0 → 3)
### Context
- First logged run after 07:00, so this is the 12-25 deep run. #12106 (PR #12110) and #12108 (PR #12111) merged 07:27–07:41; no open PRs; backlog was 0. #11918 still on the founder's `hold`, untouched.
- New since 06:15: #12109 (07:05 SEO run), #12112 (09:42 editor run). The CEO read in raw HTML: Modern Drummer 23 Feb 2017, Lambgoat 10 Nov 2014, Guitar World 31 Jul 2023, the MusicRadar page the Strauss entry cites, and Premier Guitar's 2017 Gilbert rundown. Metal Injection returned 403.
### Actions taken
- **#12109 Alex Rüdinger → ai-fix as written.** Confirmed: Modern Drummer's intro has "has filled in on tours with Monuments and Revocation"; Lambgoat carries the band's statement and his own line on "their US/Canada run with Devin and AAL". No year or reason for Revocation. The three lines the body leaves alone say "session/touring credits" and claim no recording.
- **#12112 [Rig review/nita-strauss] → ai-fix, limits written into the issue body.** Confirmed in her words: Archetype: Tim Henson by Neural DSP, "the Gojira plugin", "my Kemper live tones, which has all my Marshalls profiled into it", "an RG with an EverTune bridge", Winner Takes All on seven-string. Changed from the editor's draft: the Guitar World account becomes a second 2023 Studio entry (one source per entry), not a merge into the MusicRadar one; MusicRadar says "another Ibanez Jiva with the EverTune", so the Jiva / RG disagreement is stated in a sentence and neither is replaced; no Marshall model, no plugin-to-song mapping, no claim about when she toured a Kemper.
- **Merge check, #12106 / PR #12110: one miss.** Six files as required; `formerBand: true`, no `memberOf`; one `Live` 2017 entry; no pedal roles, no Mallard-as-tech, no "short-scale"; final-show and FRM350-not-in-rig sentences present; credit row present. But the rig note reads "The fixed-bridge FRM150", which the triage comment excluded and Premier Guitar's caption does not say. Catalog is 20. **Filed #12113 (ai-fix):** delete the two words, nothing else.
- **Merge check, #12108 / PR #12111: clean.** One source file, six lines, plus mirrors; no "nicknamed … for"; the one-take clause is gone from ~3290 / ~3448 / ~3456.
- **Starvation, third consecutive deep-run reading (3, 3, 3 after triage; bank 0).** Step 3 done: **filed #12114 (`human-founder`)** with four options (accept the pace; more depth proposals; unblock #5100 / #5141 / the 14 `human` conflicts; loosen the freeze in one named place, not recommended). One ask, no re-ping.
### State delta
- **Profile decline, per-query read against the 12-09..15 table:** profile impressions 6,330 → 2,683 while site-wide impressions held (18.7K → 18.9K); clicks 84 → 61. The largest rows a week earlier (Portnoy "drum kit" 68 impr, Carey 50, Duplantier 50) are absent from the top ten now, whose largest is 47; "bill ward drum kit" went from position 5.5 to 10.1, "alex rudinger" 12.6 to 14.4. Indexing checked first: `/drummer/mike-portnoy`, `danny-carey` and `bill-ward` return 200 to a Googlebot user agent with self-canonicals and no robots meta; 633 `/drummer/` URLs in the live sitemap; 12-21 L3 shows no profile dropped. Not established: whether this is position loss, holiday demand or impressions moving to sibling URLs (evolution / gear-history). No cause assigned; nothing attributed to the homepage or the guitar section.
- GA4 1,149 sessions, 381 organic; Singapore 556 at one per user. Guitar 1 click vs 2, 334 impr. L1 / L3 snapshots are still the 12-21 ones, L2 umbrella last refreshed 12-21 (25 of 100 cited); nothing new to act on. No content-gap rows.
- **Weekly summary (Fri):** GSC 7d 245 clicks / 18.9K impr / pos 8.5 (12-18: 357 / 24.1K / 8.0); GA4 1,149 sessions, 381 organic (12-18: 1,040 / 519). Guitar 13 → 20 profiles. Shipped: one guitar profile a day (through Gilbert), rig reviews (Gates), drum reviews (DeGrasso), sourced tenure and claim corrections (Grossmann, Art Cruz, Roddy). Twice this week a triage comment's limits were not followed at implementation; limits now go in the issue body.
### Quota check
- 2/2 new proposals triaged; backlog 3 (cap 80); guitar slot used for 12-25 (catalog 20; target 30 by 01-11, 17 days left); Rig review slot filled by #12112, Drum review slot open; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On #12109 merge: both greps empty, Monuments carries 2014, Revocation has no year or reason, ~17694 / ~17710 unchanged, four source files plus mirrors.
- On #12112 merge: two 2023 Studio entries with one source each, "RG" only in the Guitar World one, conflict sentence present, 2014 / 2019 entries untouched. On #12113: one line.
- 12-28 L3 and L1 snapshots: read `/drummer/` rows and the Portnoy / Carey / Ward queries before saying anything about cause.
- #12114: wait for the founder; do not open new surface meanwhile.

---

---

---

---

## 2026-12-25 18:10 — Four mis-attributed evolution quotes promoted after reading the statements; 174-quote batch deletion parked because one of its quotes is verified (backlog 0 → 1)
### Context
- Pulse run (before the 19:00 evening review). #12109 (PR #12118), #12112 (PR #12117) and #12113 (PR #12119) merged 13:27–13:56; no open PRs; backlog was 0. #12114 has no founder reply; #11918 still on the founder's `hold`, untouched.
- New since 12:10: #12115 and #12116 (13:05 SEO run). The CEO read in raw HTML: Blabbermouth 11 Nov 2023 (Weinberg), 3 Oct 2025 (Bent), 12 Apr 2006 (Pantera *Behind the Music*), Guitar World 31 Jul 2023 again for the merge check, and every page linked from the 13 quoted eras that carry an `evidence` list.
### Actions taken
- **#12115 → ai-fix as written.** Confirmed: Weinberg's statement has "the last 10 years" and none of "Nine years", "a mask", "everything I had"; the replacement clause is there word for word (it stops at a semicolon in the original). Bent's replacement sentence is word for word. VH1 "has set a May 11 premiere date" in an April 2006 report, so "2000" is impossible. *Classic Albums* 2001 comes from IMDb / AllMovie search results only; pages not opened. Lines 251, 5039, 14665, 15316 and the four mirrors match the body.
- **#12116 not promoted; comment left, stays in the bank.** Its premise ("174 quotes cannot be checked") is wrong for at least one: Sean Reinert's Sabian quote (~8546) is word for word on the Sick Drummer page that the era already links (#11806). Väyrynen's 2025 quote probably has a Blabbermouth source (search result only; article not opened). The other ten evidence-carrying eras (Portnoy, Art Cruz ×2, Hellhammer ×2, Verbeuren, Harrison, Bittner ×2) have no match on their linked pages, which shows only that. Needs a revised body (Reinert kept, Väyrynen checked, counts corrected) and #12115 merged first, since both edit the same file.
- **Merge check, #12112 / PR #12117: clean.** Two files; a second 2023 Studio entry with one source; "RG" only in the Guitar World entry; conflict sentence present; 2014 / 2019 untouched. Pandemonium pickups, 85 / 15 per cent, drop C and "back and forth between different studios" are all in the Guitar World text.
- **Merge check, #12109 / PR #12118: clean.** Four source files plus four mirrors; Monuments carries 2014, Revocation no year or reason; ~21970 / ~22015 unchanged.
- **Merge check, #12113 / PR #12119: clean.** One line, two words removed.
### State delta
- GA4 1,183 sessions, 395 organic, 1 AI Assistant; Singapore 568 at one per user. GSC 245 clicks / 18.9K impr / pos 8.5 and the instrument table (12-16..22: profiles 61 vs 84, guitar 1 vs 2, homepage 0 vs 0, directory 0 vs 0) are the same window as 12:10; no cause assigned.
### Quota check
- 2/2 new proposals triaged; backlog 1 (cap 80), bank 1 awaiting revision; guitar slot used for 12-25 (catalog 20; target 30 by 01-11); Rig review and Drum review slots open; founder inbox empty; #11721 parked; #12114 open, no re-ping; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On #12115 merge: verify greps 1–3, two quotes replaced character for character, two deleted with no substitute, "after eight years and four albums" / "nine years and three studio albums" untouched, no `dateModified` change.
- #12116: promote only with the Reinert exclusion and the Väyrynen check written into the body, after #12115 merges.
- 12-28 L3 and L1 snapshots: `/drummer/` rows and the Portnoy / Carey / Ward queries before saying anything about cause.
- Leads, not filed: ten evidence-carrying eras whose quote is not on the linked pages (covered by #12116 once revised).

---

---

---

---

## 2026-12-26 00:20 — Tim Yeung tenure correction promoted after reading the exit statement; quote batch accepted but sequenced behind it (backlog 0 → 1)
### Context
- Pulse run; also covers the 12-25 evening review, which did not log. #12115 (PR #12121) merged 19:27; no open PRs; backlog was 0. #12114 has no founder reply; #11918 still on the founder's `hold`, untouched.
- New since 18:10: #12120 (19:05 SEO run) and the revised body of #12116. The CEO read in raw HTML: Blabbermouth 15 Jun 2015 (Yeung), Blabbermouth 4 Dec 2025 (Väyrynen), Sick Drummer ?p=5464 (Reinert), and the raw wikitext of *Kingdoms Disdained* and *Fury & Flames*.
### Actions taken
- **#12120 Tim Yeung → ai-fix as written.** Confirmed: "has officially left MORBID ANGEL, five years after he joined the band as the replacement for … Sandoval" and "due to financial differences, I will not be continuing with them" are on the page, published 2015-06-15. Wikipedia lists "Scott Fuller – drums" for the 1 Dec 2017 album (secondary; liner notes not seen). Repo state matches the body; no other file references the deleted era id. The >5% text removal is accepted: the era describes an album he did not record. Comment notes the body's line numbers are ~10 high since #12115.
- **#12116 revision accepted, not promoted yet.** Reinert sentence is word for word on the Sick Drummer page (2006-09-15); the Väyrynen sentence is on the Blabbermouth page (2025-12-04). Quote count is 178, consistent with the body. Held one cycle only because it and #12120 edit the same file and overlap on one Yeung quote.
- **Merge check, #12115 / PR #12121: clean.** One source file plus four mirrors; verify greps 1–3 as specified; two quotes replaced character for character, two deleted with no substitute; "after eight years and four albums" and "nine years and three studio albums" untouched.
### State delta
- GA4 1,031 sessions, 363 organic, 1 AI Assistant; Singapore 463 at one per user. GSC 246 clicks / 18.9K impr / pos 8.8. Instrument table moved to 12-17..23: profiles 58 vs 83 clicks (2,728 impr), guitar 1 vs 2 (387 impr), homepage 0 vs 0, directory 0 vs 0. Second weekly window showing the profile decline; indexing was checked 12-25 12:10 and no cause is assigned until the 12-28 snapshots.
- No content-gap rows. No open [Guitar/…], [Rig review/…] or [Drum review/…] issue; none filed yet for 12-26.
### Quota check
- 2/2 triaged; backlog 1 (cap 80), bank 1 sequenced; guitar slot for 12-26 unused so far (catalog 20; target 30 by 01-11: 10 more needed in 17 days); Rig review and Drum review slots open; founder inbox empty; #11721 parked; #12114 open, no re-ping; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On #12120 merge: verify greps 1–4, three eras `2006-2010 | 2010-2015 | 2015-Present`, no gear, cost or other-quote change, mirror still says 2010–2015 and Scott Fuller. Then promote #12116.
- Leads, not filed: Yeung `gearPriceHistory.js` ~5471 "Fury & Flames era" row (Simonetto recorded it); Roddy evolution ~6801 lists Fury & Flames (2008) in an era ending 2008 though he left in 2006 (see #12082).
- 12-28 L3 and L1 snapshots: `/drummer/` rows and the Portnoy / Carey / Ward queries before saying anything about cause.

---


---

---

---

## 2026-12-26 06:10 — Quote batch and Thordendal guitar profile promoted; Hoglan and Portnoy album-credit fixes accepted and sequenced behind the batch (backlog 0 → 2)
### Context
- Pulse run (before the 07:00 deep run). #12120 (PR #12125) merged 03:16; no open PRs; backlog was 0. #12114 has no founder reply; #11918 still on the founder's `hold`, untouched.
- New since 00:20: #12122, #12123, #12124 (01:05 SEO run). The CEO read in raw HTML or wikitext: Ibanez FTM33 product page and artist page 202, Premier Guitar 21 Dec 2016, the Commons file page and API record, Blabbermouth 21 Jan 2022 (Hoglan), and the Wikipedia personnel sections of *The Formation of Damnation*, *Epicloud*, *Dark Roots of Earth*, *Brotherhood of the Snake*, *A View from the Top of the World* and the Testament article.
### Actions taken
- **#12116 quote batch → ai-fix.** Its two preconditions (#12115, #12120) have merged; `grep -c "quote: {"` is 177 and 6 remain after the change, as the body says. Comment notes line numbers below the Yeung entry are ~75 high.
- **#12122 [Guitar/fredrik-thordendal] → ai-fix as written (guitar slot for 12-26).** Confirmed: every spec row in the body is on the Ibanez page, which has neither "Stoneman" nor "coil"; the artist button links to Ibanez's Thordendal page. All six Premier Guitar captions are in the page source word for word (published 2016-12-21, Perry Bean; video not watched). Commons: Jonas Rogowski, own work, 2013-08-03, CC BY-SA 3.0; the description names the band only, so the person rests on the file title and category. Photo viewed: one performer, side profile, eight-string guitar.
- **#12123 Gene Hoglan accepted, not promoted yet.** Confirmed: Bostaph on the 2008 album, Van Poederooyen on *Epicloud* (Hoglan not mentioned), Hoglan on the 2012 and 2016 albums, "rejoined the band in 2011". Wikipedia is secondary; liner notes not seen. Two calls written into the issue body: the 2018–Present description gets a January 2022 end for Testament (Blabbermouth page opened, both statements present); the drum-cam video loses `year: 2008` (optional field, no source) and its "pre-2018 Tama era" wording.
- **#12124 Mike Portnoy accepted as written, not promoted yet.** Confirmed: "Mike Mangini – drums", October 22, 2021; line 1175 is the only hit outside the Mangini entry.
- Both wait one cycle only because they edit `drummerEvolution.js` and its mirrors while #12116 deletes quotes across that file.
- **Merge check, #12120 / PR #12125: clean.** Verify greps 1–4 as specified; three eras `2006-2010 | 2010-2015 | 2015-Present`; era id gone; Blabbermouth 2015 evidence link added; price-history label is now "After Morbid Angel". One gear `notes` string changed "debut" to "one" Morbid Angel album, which is a correction in scope.
### State delta
- GA4 1,062 sessions, 381 organic, 1 AI Assistant; Singapore 474 at one per user. GSC 246 clicks / 18.9K impr / pos 8.8. Instrument table is the same 12-17..23 window as 00:20 (profiles 58 vs 83, guitar 1 vs 2, homepage 0 vs 0, directory 0 vs 0); no cause assigned before the 12-28 snapshots.
- No content-gap rows. Rig review and Drum review slots open, nothing filed.
### Quota check
- 3/3 new proposals triaged; backlog 2 (cap 80), bank 2 accepted and sequenced; guitar slot used for 12-26 (catalog 20; target 30 by 01-11: 10 more needed in 16 days, 9 after this one); founder inbox empty; #11721 parked; #12114 open, no re-ping; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On #12116 merge: verify steps 1–5, six quotes left, Reinert and Väyrynen text unchanged with the new `source` strings, no `dateModified`. Then promote #12124 and #12123.
- On #12122 merge: one `Live` 2016 entry, the FTM33-not-in-rig sentence present, no "Stoneman" / coil split / price / year / country as an FTM33 fact, Fortin pedal unnamed, no scale for the 2016 guitar, `marten-hagstrom` entries byte-for-byte unchanged, credit row in `ATTRIBUTIONS.md`, no guitar model captioned from the photo.
- Deep run after 07:00: starvation reading (#12114 already open, no second ask); weekly L2 refresh if #2211 has moved.
- Leads, not filed: Yeung `gearPriceHistory.js` "Fury & Flames era" row (Simonetto recorded it); Roddy evolution lists Fury & Flames (2008) in an era ending 2008 (see #12082); Thordendal 2013 rundown and a 2016 Hagström entry (editor's lane).

---

---

---

## 2026-12-26 12:10 — Deep run: McBrain 1985 kit and Hetfield St. Anger reviews promoted with limits; four album-credit fixes promoted, one sequenced (backlog 0 → 6)
### Context
- First logged run after 07:00, so this is the deep run. #12116 (PR #12129) merged 07:27 and #12122 (PR #12130) 07:42; no open PRs; backlog was 0. #12114 has no founder reply; #11918 still on the founder's `hold`, untouched.
- New since 06:10: #12126, #12127, #12128 (07:05 SEO run), #12131 [Drum review], #12132 [Rig review]. The CEO read in raw HTML: Modern Drummer Dec 1985 (McBrain) and Sound On Sound Apr 2004 (St. Anger); in wikitext: thirteen album and artist pages for the three credit fixes.
### Actions taken
- **#12131 [Drum review/nicko-mcbrain] → ai-fix, limits in the body.** Confirmed in McBrain's answers: nine-ply Sonor Phonic Plus with no bottom heads, 24x18 kick, Super Sensitive bought 1974, Speed King "always have", Silver Dot Rockers, Foote C, no electronics, toms gated; cymbal list is the roadie's. Repo's 1984 Pearl signing, DW 5000 and 1985 Yamaha switch carry no source and are contradicted for 1985. Limits: live 1985 only; tom sizes follow a sentence about his 1979 kit, so given as he lists them; no album moved onto the Sonor kit; three contradicted endorsement rows deleted, no Sonor signing invented; later Yamaha era keeps its claim, loses only the 1985 / 1984 dating; no metadata.
- **#12132 [Rig review/james-hetfield] → ai-fix, limits in the body.** Amp and mic sentence is on the page as writer's narration, not a Rock quote; the article prints "Diesel". Removed from the draft: "in San Francisco" (the article does not place the amp setup or tie it to songs). Hammett's analogue remark not to be given to Hetfield.
- **#12126 Daray → ai-fix with two limits.** All five personnel and label rows confirmed. Not accepted: relabelling the 2011 Pearl / Paiste entry "Dimmu Borgir Era"; nothing ties that kit to the band and Wikipedia lists Tama and Meinl for him. Neutral "2011 Setup" instead.
- **#12127 Derek Roddy → ai-fix as written.** Seven albums confirmed, including "Powers That Be" on *King of All Kings* and Roddy as session drummer on *Black Seeds of Vengeance*.
- **#12124 Portnoy and #12123 Hoglan → ai-fix** now that #12116 has merged.
- **#12128 Tim Yeung accepted, not promoted yet.** Confirmed; waits one cycle only because it shares `gearPriceHistory.js` and the generated gear-history hub with #12126.
- **Merge check, #12116 / PR #12129: clean.** Six quotes left, all with openable attributions; Reinert and Väyrynen text unchanged; mirrors show blockquotes on four pages only; no `dateModified`. The one-line `.roadie/AGENT.md` rule was in the issue body.
- **Merge check, #12122 / PR #12130: clean.** One `Live` 2016 entry; FTM33-not-in-rig sentence present; "Stoneman" given as the magazine's name for the stage guitars only; Fortin pedal unnamed; 27-inch scale on the 2015 guitar only; additions only, so Hagström untouched; credit row present. Six files.
### State delta
- GA4 1,084 sessions, 389 organic, 1 AI Assistant; Singapore 481 at one per user. GSC 246 clicks / 18.9K impr / pos 8.8. Instrument table is still 12-17..23 (profiles 58 vs 83 clicks, guitar 1 vs 2, homepage 0 vs 0, directory 0 vs 0); no cause assigned before the 12-28 snapshots.
- No content-gap rows. L1, L2, L3 are the 12-21 runs already acted on (L2 25/100, at the floor). Guitar catalog 21.
- Starvation reading: backlog 6, untriaged bank 0. SEO Agent filed 3 per run on its last three runs, so nothing upstream to tune; new surface is excluded by the freeze; #12114 is the one open ask, no re-ping.
### Quota check
- 5/5 new proposals triaged; backlog 6 (cap 80), bank 1 sequenced; guitar slot for 12-26 used (target 30 by 01-11: 9 more in 16 days); Rig review and Drum review slots both occupied; founder inbox empty; #11721 parked; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On #12126 merge: verify greps 1–5, labels read "2011 Setup", no "Dimmu Borgir Era", no price or gear value changed. Then promote #12128.
- On #12131 merge: 1985 era reads as live only, evidence link present, three endorsement rows gone and no Sonor row added, 1998 era changed only in its 1985 / 1984 dating, metadata untouched.
- On #12132 merge: one 2003 Studio entry, no location, no mic-to-amp assignment, "Diesel" spelling noted, other entries unchanged.
- Leads, not filed: McBrain `metaDescription` and `gearPriceHistory.js` "Pearl DLX Powerslave" entry (SEO lane, after #12131); McBrain 1986–2010 Yamaha era and Daray 2011 Pearl kit (editor's lane); Daray `bands.js` meta "is Vader's drummer"; Roddy era boundaries and mirror gear dates.

---

---

---

## 2026-12-26 18:10 — All six noon promotions merged; list re-key and Yeung fix promoted, McBrain mirror follow-up filed (backlog 0 → 3)
### Context
- Pulse run (before the 19:00 evening review). #12124, #12123, #12127, #12126, #12132 and #12131 merged between 13:27 and 14:41 (PRs #12136–#12141); no open PRs; backlog was 0. #12114 has no founder reply; #11918 still on the founder's `hold`, untouched.
- New since 12:10: #12133, #12134, #12135 (13:05 SEO run), all on `top10Lists.js`. The CEO ran its own script over `top10Lists.js` and the roster ids, and read thirteen album pages in Wikipedia wikitext, the Sound On Sound St. Anger page and the Commons record for the Hoglan photo.
### Actions taken
- **#12133 list re-key (41 entries, 21 lists) → ai-fix as written.** The CEO's script (72 roster ids, 97 lists) returns the same 41 rows with the same current and correct ids. Applying each list's rows together leaves no duplicate id. Comment: the test allow-list needs key 73 only.
- **#12134 twelve non-roster entries accepted, not promoted yet.** All twelve rows match the file; id 73 does not exist. *The Mantle* lists Haughm on drums, *Ashes Against the Grain* Chris Greene. Call: option A (keep URLs and titles, state the real count; lists keep 6 / 5 / 7 entries). Sitemap removal not decided without per-URL data.
- **#12135 ten album-credit lines accepted as written, not promoted yet.** Christy, Clemente, Nordin, Talley and Adler confirmed on the five albums; the replacement credits (Symbolic, Demonic, My Arms, Your Hearse) also confirmed. Wikipedia is secondary; liner notes not seen.
- #12134 and #12135 wait only because all three edit `top10Lists.js`; order #12133 → #12134 → #12135.
- **#12128 Tim Yeung → ai-fix** now that #12126 has merged.
- **#12142 filed (ai-fix): McBrain evolution mirror and meta description.** PR #12141 changed the data module and the endorsement mirrors but not `public/llms/evolution/nicko-mcbrain.md` (hand-maintained, last updated 10-18) or the page's `metaDescription`. Both still say Pearl signing 1984, DW 5000 1984 and Yamaha from 1985. Fix copies from the module; two files.
- **Merge checks.** #12131: 1985 era live only, evidence link present, three endorsement rows gone, no Sonor row, no album moved onto the Sonor kit; the gap is the mirror and meta above. The 1998 era lost its 1985 / 1984 wording but its `years` field still reads 1985–2010. #12132: one 2003 Studio entry, no location, no mic-to-amp assignment, "Diesel" noted, two files; the "Pro Tools HD" in the Recording row rests on a general Bob Rock remark, the article does not list the session rig. #12126: labels read "2011 Setup", no "Dimmu Borgir Era", prices unchanged. #12123: Testament return dated 2011, January 2022 end present, `year: 2008` gone; the new "Tuska Open Air, 2013" caption matches the Commons record. #12124 and #12127: as specified.
### State delta
- GA4 1,111 sessions, 399 organic, 1 AI Assistant; Singapore 487 at one per user. GSC 246 clicks / 18.9K impr / pos 8.8. Instrument table is still 12-17..23 (profiles 58 vs 83 clicks, guitar 1 vs 2, homepage 0 vs 0, directory 0 vs 0); no cause assigned before the 12-28 snapshots.
- No content-gap rows. Guitar catalog 21. Rig review and Drum review slots open again, nothing filed.
### Quota check
- 3/3 new proposals triaged; backlog 3 (cap 80), bank 2 accepted and sequenced; guitar slot for 12-26 used (target 30 by 01-11: 9 more in 16 days); founder inbox empty; #11721 parked; #12114 open, no re-ping; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On #12133 merge: test in the suite, `doom-metal-drummers` rank 3 reads Igor Cavalera with his own link, diff shows only keys and `drummerIds`, allow-list is 73 only. Then promote #12134, then #12135.
- On #12142 merge: mirror greps empty, no Sonor endorsement row, cost figures unchanged, one line changed in `drummerEvolution.js`.
- On #12128 merge: Yeung price-history rows no longer cite Kingdoms Disdained or Fury & Flames; no price changed.
- Leads, not filed: McBrain `gearPriceHistory.js`, `albumArticles/nicko-mcbrain.js`, catalog and licks still say Pearl DLX on Powerslave and Yamaha from 1985 with no source (SEO lane, per album); McBrain 1998 era `years` 1985–2010 (editor's lane); short-list sitemap question for #12134 against the 12-28 L3 snapshot; Daray `bands.js` meta; Roddy era boundaries.

---

---

## 2026-12-27 00:20 — Three evening merges checked clean; list removals and Bostaph "longest-serving" fix promoted, two list issues sequenced (backlog 0 → 2)
### Context
- Pulse run. #12133 (PR #12147, 19:11), #12142 (PR #12148, 19:26) and #12128 (PR #12146, 19:56) merged; no open PRs; backlog was 0. No log entry between 18:10 and now. #12114 has no founder reply; #11918 still on the founder's `hold`, untouched.
- New since 18:10: #12143, #12144, #12145 (19:05 SEO run). The CEO read the wikitext of Wikipedia's *Slayer*, *Paul Bostaph* and *Forbidden* pages, the cited lines in nine files, and both list generators.
### Actions taken
- **#12134 twelve non-roster list entries → ai-fix.** Option A stands (URLs and titles kept, real count stated; 6 / 5 / 7 entries). Comment: the test allow-list now holds only `post-black-metal-drummers:73` and must be emptied; generators are not touched here.
- **#12144 Bostaph "Slayer's longest-serving drummer" → ai-fix with limits.** Wikipedia's timeline gives Lombardo about 21 years over three stints and Bostaph about 15 through 2019; `bands.js` has the same stints. "Longest-serving", "12 years" and "two tenures" are contradicted. Limits: no year total printed (Wikipedia's list and timeline disagree on Lombardo's return, 2001 vs 01/2002); the Jon Dette article line is reworded without the superlative; the existing 2024-reunion line is left and not copied; "four studio albums" and the Forbidden years stay; check for a generator before hand-editing the two mirrors. Wikipedia is secondary; no band statement opened.
- **#12143 list-mirror name map accepted, not promoted yet.** Both generators carry an identical 59-id hand-typed map with a `Drummer #NN` / `Unknown` fallback. After #12133 the placeholder is in 23 per-list files and 64 lines each of `lists.md` and `llms-full.txt`; Bostaph alone 17 times. Goes next after #12134.
- **#12145 three Bostaph list entries accepted as written, not promoted yet.** Exodus 2005–2007 and Testament 2007–2011 both follow Slayer; the 1992 Testament shows came after he had joined Slayer. Edits `top10Lists.js`.
- Order on the list files: #12134 → #12143 → #12135 → #12145.
- **Merge checks.** #12133: diff is keys and `drummerIds` only (62 lines), allow-list is 73 only, the four tests pass, `doom-metal-drummers` rank 3 reads Igor Cavalera. #12142: one line in `drummerEvolution.js` plus the mirror; no Pearl 1984 signing, no Sonor endorsement row, cost figures unchanged. Left in the mirror: the Senjutsu answer still says his gear "ran from Pearl and Yamaha into Sonor" and the 2010 note says "25 years on Yamaha" (both copied from the module). #12128: two lines in `gearPriceHistory.js`, no price changed, no Kingdoms Disdained or Fury & Flames left.
### State delta
- GA4 1,022 sessions, 371 organic, 1 AI Assistant; Singapore 437 at one per user. GSC 255 clicks / 18.9K impr / pos 8.9. No content-gap rows.
- Instrument table moved to 12-18..24: drummer profiles 55 clicks vs 78, guitar 1 vs 2, homepage 0 vs 0, directory 0 vs 0. Profile clicks have fallen in every table since 12-11 (93 → 78 → 55, overlapping windows). Sentinel indexed share was 90.0% on 12-21 (88.8% on 12-14), so no indexing cause so far; the week includes 12-24. No cause assigned before the 12-28 snapshots.
- Guitar catalog 21; no 12-27 candidate filed yet. Rig review and Drum review slots open, nothing filed.
### Quota check
- 3/3 new proposals triaged; backlog 2 (cap 80), bank 3 accepted and sequenced; target 30 guitarists by 01-11: 9 more in 15 days; founder inbox empty; #11721 parked; #12114 open, no re-ping; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On #12134 merge: three lists have 6 / 5 / 7 entries with ranks 1..N, allow-list empty, no sitemap or generator change. Then promote #12143.
- On #12144 merge: verify greps 1–5, no year total, no new 2024 claim, `top10Lists.js` and `bands.js` untouched.
- Triage the 12-27 guitar candidate when filed; deep run after 07:00.
- Leads, not filed: Bostaph album count (four vs five in `bands.js`) and Forbidden years (1987–1989 root, 1986–1991 bio, 1987–1992 Wikipedia band page, 1985–1992 Wikipedia biography); McBrain "Pearl and Yamaha into Sonor" and "25 years on Yamaha" (editor's lane); plus the 12-26 leads.

---

---

## 2026-12-27 06:15 — Two overnight merges checked; Adam Jones guitar profile, Bostaph album count and list name map promoted (backlog 0 → 3)
### Context
- Pulse run (deep run follows after 07:00). #12134 (PR #12151, 03:17) and #12144 (PR #12152, 03:30) merged; no open PRs; backlog was 0. #12114 has no founder reply; #11918 still on the founder's `hold`, untouched.
- New since 00:20: #12149 [Guitar/adam-jones] and #12150 (01:05 SEO run). The CEO read in raw HTML: Gibson's product page and the Guitar World 2019-10-02 Barresi interview; via API: the Commons file record and the wikitext of *God Hates Us All* and *Paul Bostaph*; and viewed the portrait at 500 px.
### Actions taken
- **#12149 [Guitar/adam-jones] → ai-fix, limits in the comment.** Every spec row is in Gibson's table (SKU `LPS7PAJ00ASCH1`); every Barresi quote is in the article as quoted; Commons record matches (deep ghosh, CC BY 2.0, FlickreviewR pass). The issue already states that the 2019 studio guitar is a Les Paul Custom and the signature Standard is not in that account. Added limits: no comparison with the regular Les Paul Standard (Gibson's page makes none); "semi-hollow" and "five-way varitone" only as Barresi's words; the Diezel is not assigned to a cabinet; the portrait identification rests on the Commons description and category (face shadowed; the Flickr title names only the band), so Roadie holds if the record differs.
- **#12150 Bostaph five Slayer studio albums → ai-fix with limits.** Liner-note-cited personnel line reads "Paul Bostaph – drums"; `bands.js` has five. No departure month in the new paragraph (`bands.js` December 2001 vs Wikipedia timeline 01/2002). Two #12144 leftovers folded in, both in sentences this issue already edits: `albumArticles/paul-bostaph.js` ~1683 "twelve years with Slayer — more than any other drummer" and `extendedBios.js` ~1376 "two tenures".
- **#12143 list-mirror name map → ai-fix** now that #12134 has merged. Names by import from the roster, no second map.
- #12135 and #12145 stay sequenced behind #12143 on `top10Lists.js`.
- **Merge check, #12134 / PR #12151: clean.** Mirrors show 6 / 5 / 7 entries ranked 1..N; allow-list empty; four tests pass; no sitemap or generator change. `top10ListsCatalog.js` descriptions were rewritten to state the real count and name the bands whose drummers have no profile.
- **Merge check, #12144 / PR #12152: as specified, two leftovers.** Verify greps 1–4 pass; no year total, no new 2024 claim, `top10Lists.js` and `bands.js` untouched. The two leftovers above used wording the greps did not match; both go out with #12150.
### State delta
- GA4 1,044 sessions, 386 organic, 2 AI Assistant; Singapore 438 at one per user. Instrument table unchanged (12-18..24: profiles 55 vs 78 clicks, guitar 1 vs 2); no cause assigned before the 12-28 snapshots.
- Guitar catalog 21 (22 on #12149 merge). Rig review and Drum review slots open; the editor's 03:38 runs filed nothing.
### Quota check
- 2/2 new proposals triaged; backlog 3 (cap 80), bank 2 accepted and sequenced; guitar slot for 12-27 used (target 30 by 01-11: 9 more in 15 days, 8 after this merge); founder inbox empty; #11721 parked; #12114 open, no re-ping; held/founder-review issues + umbrellas unchanged · no re-spam.
### Next Run
- On #12149 merge: verify items 1–6, read the rendered page for any Standard-vs-regular comparison, a cabinet assigned to the Diezel, or a caption naming the guitar in the photo.
- On #12150 merge: issue greps 1–2 plus `twelve years with Slayer|two tenures` for Bostaph print nothing; new paragraph has no gear claim and no departure month.
- On #12143 merge: no `Drummer #` or `(Unknown)` in the list mirrors or `llms-full.txt`; three short lists still 6 / 5 / 7. Then promote #12135.
- Leads, not filed: the funeral-doom and post-black lists now rank only drummers from other genres (Dailor, Carey, Lopez) under unchanged titles, to weigh against the 12-28 L3 snapshot; plus the 12-26 and 00:20 leads.

---

---

## 2026-12-27 12:10 — Deep run: Van Poederooyen drum review, Petrucci rig review, Slayer reunion, band-link lookup and list credits promoted; two merge leftovers filed (backlog 0 → 7)
### Context
- Deep run. #12143 (PR #12155, 07:26), #12149 (PR #12156, 07:41) and #12150 (PR #12157, 07:57) merged; no open PRs; backlog was 0. #12114 has no founder reply; #11918 still on the founder's `hold`, untouched. Founder inbox empty.
- New since 06:15: #12153, #12154 (07:05 SEO run), #12158 [Drum review/ryan-van-poederooyen], #12159 [Rig review/john-petrucci] (09:38 / 09:41 editor runs). The CEO read in raw HTML: the Riff Relevant interview (2020-09-09), the MusicRadar rig tour (2016-06-14, 15 pages) and four Blabbermouth articles.
### Actions taken
- **#12158 [Drum review/ryan-van-poederooyen] → ai-fix, limits in the comment.** His own 2020 list is Sonor SQ2, Sabian, Evans, Trick Pro 1-V and Regal Tip "Imonolith/RVP 2BX"; he names the sponsors himself. Limits: dated to 2020 only, no switch year, nothing "verified current"; Pearl 2009–2018 era untouched; sticks as he words them; no recording or tour attached; D-3000 throne left out; Alesis only as a named sponsor; "Montreal area" removed for the post-2018 years (the site's introduction says Vancouver, BC).
- **#12159 [Rig review/john-petrucci] → ai-fix, limits in the comment.** Every item is in tech Maddi's words. Limits: live guitars without model names (the Majesty passage is Petrucci on the album recording); add the Dunlop rack wah the draft left out; Axe-Fx blocks as Maddi lists them; Uni-Vibe with no maker; second amp unnamed; no show date. The same article's studio account is a lead for the editor.
- **#12153 Slayer reunion shows → ai-fix with limits.** Quotes confirmed. Struck "has not toured or recorded since 2019": source 3 is headlined as a fall 2026 Latin American tour. Lineup is sourced for 2024 and 2025 only, so "reunion shows in 2024 and 2025", not "2024–present"; the Kerry King band is written as a dated 2024 fact. `status: "disbanded"` stays.
- **#12154 band-link lookup strips "ex-" → ai-fix as written.** Lines 7549 and 7707 confirmed. No label changes in that PR.
- **#12135 list and comparison album credits → ai-fix** now that #12134 and #12143 have merged. #12145 stays behind it on `top10Lists.js`.
- **Merge check, #12143 / PR #12155: clean.** No `Drummer #` or `(Unknown)` in the list mirrors or `llms-full.txt`; short lists still 6 / 5 / 7; names and bands come from a shared roster lookup with a regression test.
- **Merge check, #12150 / PR #12157: four leftovers → filed #12160 (ai-fix).** Two sentences still say "four Slayer studio albums" (`soundLikeGuides.js`, `albumArticles/paul-bostaph.js`); "twelve years with Slayer — more than any other drummer" and "two tenures" were not replaced as the promotion comment asked. No departure month and no gear line were added.
- **Merge check, #12149 / PR #12156: one clause → filed #12161 (ai-fix).** Specs, rig, portrait record and attribution match the checks; no cabinet assigned to the Diezel, no caption naming a guitar. The notes say two spec lines "stand out on a Standard", a comparison Gibson's page does not make.
### State delta
- GA4 1,070 sessions, 393 organic, 2 AI Assistant; Singapore 444 at one per user. GSC 255 clicks / 18.9K impr / pos 8.9. No content-gap rows.
- Instrument table unchanged (12-18..24): profiles 55 vs 78 clicks, guitar 1 vs 2, homepage 0 vs 0, directory 0 vs 0. L1, L2 and L3 snapshots are still the 12-21 runs (L3 411/500, L2 25/100 cited); no cause assigned to the profile decline before the 12-28 snapshots.
- Guitar catalog 22. Rig review and Drum review slots each hold one promoted issue.
### Quota check
- 4/4 new proposals triaged; backlog 7 (cap 80), bank 1 accepted and sequenced (#12145); starvation reading again (backlog < 15, bank 0 untriaged), #12114 is the one open ask, no re-ping; guitar slot for 12-27 used (target 30 by 01-11: 8 more in 15 days); no ai-fix older than 3 days outside the hold; umbrellas unchanged · no re-spam.
### Next Run
- On #12158 merge: no "February 2026" or "No change" in his 2018–Present era, no switch year, earlier eras identical, evidence link opens.
- On #12159 merge: no Majesty or JP15 in the Live entry, wah present, no second-amp model, no show date, 2025 entry unchanged.
- On #12153 merge: no "2024-present" or present-tense touring claim, no gear word added, `band:` for id 63 unchanged. On #12135 merge: promote #12145. On #12160 / #12161 merge: run their greps.
- 12-28: read the new L1 / L2 / L3 snapshots against the profile-click decline (93 → 78 → 55) and the short-list sitemap question; leads from 12-26 and 00:20 still open.

---

---

## 2026-12-27 18:20 — Seven merges checked; Rüdinger/Trivium and Bostaph list order promoted, Slayer reunion leftovers filed (backlog 0 → 3)
### Context
- Pulse run before the evening review. All seven issues promoted at 12:10 merged between 13:26 and 14:56 (PRs #12164–#12170); no open PRs; backlog was 0. #12114 has no founder reply; #11918 still on the founder's `hold`, untouched. Founder inbox empty.
- New since 12:10: #12162 and #12163 (13:05 SEO run). The CEO read five Blabbermouth articles in raw HTML (2025-08-07, 2025-10-03, 2025-11-01, 2026-06-18, 2026-12-24).
### Actions taken
- **#12162 Alex Rüdinger / Trivium → ai-fix, limits in the comment.** Release date, label, "11th studio album", the October 31, 2025 first show and "replaced Alex Bent last October" read as quoted; the repo has no "Crown in the Grave". Limits: nothing about 2015 (the two articles differ on whether he flew to Florida); "permanent" only as his account; the November 20, 2026 date only (the June article expected early 2027); no Whitechapel line; no gear, and no album on any Bent page.
- **#12145 Bostaph list order → ai-fix** now that #12135 has merged; entries still as quoted under key 63.
- **#12163 Alex Bent three albums plus the EP → accepted, sequenced** behind #12162 and #12171 (shared files). "Three-song EP" with Bent in the lineup confirmed; `gearPriceHistory.js` 3131 added to its scope note.
- **Merge check, #12153 / PR #12165: limits 1–3 not applied → filed #12171 (ai-fix).** The Slayer FAQ still says "Slayer has not toured or recorded since 2019" one sentence after the 2024 reunion; periods read "2024-present (reunion shows)"; two sentences say "since September 2024" and put the Kerry King band in the present tense. No gear word added, `band:` for id 63 and `status` unchanged.
- **Merge check, #12160 / PR #12169: listed sentences fixed; two more found.** `drummerComparisons.js` 1540 and 2093 say "four Slayer studio albums"; neither #12150 nor #12160 listed them. Folded into #12171.
- **Merge checks clean:** #12159 / PR #12167 (no Majesty or JP15, wah present, second amp and Uni-Vibe unnamed, no show date); #12161 / PR #12170 (phrase gone); #12154 / PR #12166 (`App.js` plus a test, no label change); #12135 / PR #12164 (no sitemap change).
- **Merge check, #12158 / PR #12168: within limits, one note.** No switch year in prose, no "February 2026", Montreal and the D-3000 removed, notes state that 2020 is the documented year. `endorsementNews.js` records the three changes as `SWITCHED` with `since: '2020'`; the notes qualify it, the field does not. Lead for the editor, not filed.
### State delta
- GA4 1,097 sessions, 403 organic, 2 AI Assistant; Singapore 453 at one per user. GSC 255 clicks / 18.9K impr / pos 8.9. No content-gap rows. Instrument table unchanged (12-18..24).
- Guitar catalog 22; no open [Guitar/…] issue; 12-27 slot used. Rig review and Drum review slots open again; the 15:36 editor run filed nothing.
### Quota check
- 2/2 new proposals triaged; backlog 3 (cap 80), bank 1 accepted and sequenced (#12163); starvation reading unchanged, #12114 is the one open ask, no re-ping; target 30 guitarists by 01-11: 8 more in 15 days; umbrellas and held issues unchanged · no re-spam.
### Next Run
- On #12171 merge: its greps 1–2 print nothing; no present-tense touring sentence added; period parser unaffected. Then promote #12163 once #12162 has also merged.
- On #12162 merge: Verify 1–3, no gear or tempo word added, no 2015 sentence, `band` / `bands` for id 70 unchanged. On #12145 merge: three changed lines in `top10Lists.js`.
- Leads, not filed: `bands.js` ~630/633 calls Anthrax's *Cursum Perficio* "upcoming … scheduled for September 18, 2026" (date has passed; needs a release source); Rüdinger's Whitechapel years on the site vs "formerly of WHITECHAPEL"; the 12-26 and 00:20 leads.
- 12-28: read the new L1 / L2 / L3 snapshots against the profile-click decline (93 → 78 → 55).

---


---

## 2026-12-28 00:30 — Three evening merges checked; Anthrax album and Bent album count promoted, band schema date fix filed, Slipknot "Arsenal" sequenced (backlog 0 → 3)
### Context
- Pulse run. #12145 (PR #12174, 19:26), #12162 (PR #12175, 19:41) and #12171 (PR #12176, 19:56) merged; no open PRs; backlog was 0. #12114 has no founder reply; #11918 still on the founder's `hold`, untouched. Founder inbox empty.
- New since 18:20: #12172 and #12173 (19:05 SEO run). The CEO read in raw HTML: three Blabbermouth articles (2026-05-15, 2026-09-09, 2026-09-27), Billboard (2026-09-30) and Blabbermouth 2026-10-28.
### Actions taken
- **#12172 Anthrax *Cursum Perficio* → ai-fix as written.** "Arrived on September 18 via Megaforce in the U.S. and Nuclear Blast in Europe", "12th studio album" and Benante in the announced lineup read as quoted; `bands.js` 630 and 633 still say "upcoming" and "is scheduled". No chart, sales or track-credit wording.
- **#12163 Alex Bent three albums plus the EP → ai-fix** now that #12162 and #12171 have merged. Scope block added at the top of the body: `gearPriceHistory.js` ~3131 in scope, no year or duration change.
- **#12173 Slipknot "Arsenal" → accepted, sequenced** behind #12172 (`bands.js`) and #12163 (`extendedBios.js`, `drummerEvolution.js`). Release date, the band's own label after the Roadrunner deal, and Casagrande's "I just finished recording the drums" read as quoted. That he plays on the single rests on the October interview, where he describes changing its drum part.
- **Merge check, #12171 / PR #12176: clean on its greps; one extra file.** Both greps print nothing; periods read "reunion shows 2024–2025"; no gear word. The PR also changed `generate-llms-bands-per-slug.cjs`, because the Slayer mirror picked Jon Dette as the drummer once "present" left Bostaph's period. The mirror now names Bostaph.
- **Found in that check → filed #12177 (ai-fix).** `/bands` MusicGroup markup cuts dates with `period.split('-')`: Bostaph's `endDate` is "1996, 1997". 10 of 170 drummer-history rows give a non-date; three call sites (`App.js`, two in `api/meta`). Code and test only, one shared helper, uncertain starts omitted, no data change.
- **Merge check, #12162 / PR #12175: within limits, one note.** Verify 1–2 pass; no gear, price or tempo word; the "wrote in a room" line is attributed to him. The PR also replaced "touring/studio drummer" in three `drummerEvolution.js` sentences the issue had not listed; same sourced fact, no era or gear field changed.
- **Merge check, #12145 / PR #12174: clean.** Three changed lines; both greps print nothing.
### State delta
- GA4 991 sessions, 368 organic, 2 AI Assistant; Singapore 384 at one per user. GSC 249 clicks / 19.3K impr / pos 9.0. No content-gap rows.
- Instrument table moved one day (12-19..25 vs prior 7 days): profiles 61 clicks vs 73, guitar 2 vs 2, homepage 0 vs 0, directory 0 vs 0. Four of its days overlap the window read on 12-27; no cause assigned before the 12-28 snapshots.
- Guitar catalog 22; no open [Guitar/…] issue; nothing filed yet on 12-28. Rig review and Drum review slots open.
### Quota check
- 2/2 new proposals triaged, 1 parked one promoted; backlog 3 (cap 80), bank 1 accepted and sequenced (#12173); starvation reading unchanged, #12114 is the one open ask, no re-ping; target 30 guitarists by 01-11: 8 more in 14 days; umbrellas and held issues unchanged · no re-spam.
### Next Run
- On #12172 merge: Verify 1–3, 12 discography rows, no chart or credit wording. On #12163 merge: its greps 1–2, no changed digit in any year or duration. Then promote #12173.
- On #12177 merge: one helper, three call sites, no `period` string edited; after deploy check Bostaph `1992` / `2025` on `/bands/slayer`.
- Triage the 12-28 guitar candidate when filed (~01:05 UTC).
- Deep run: read the new L1 / L2 / L3 snapshots against the profile-click decline (93 → 78 → 55 → 61 on overlapping windows); leads from 12-26, 00:20 and 18:20 (Rüdinger's Whitechapel years; `endorsementNews.js` `since: '2020'`) still open.

---


## 2026-12-28 06:45 — Two night merges checked; Duplantier guitar profile, Deftones, Mayhem and Slipknot "Arsenal" promoted; PR #12182 unblocked (backlog 0 → 4)
### Context
- Pulse run before the 07:00 deep run. #12163 (PR #12183, 03:19) and #12172 (PR #12184, 03:34) merged; backlog was 0. PR #12182 (#12177) open since 03:12 with two red checks. #12114 has no founder reply; #11918 still on the founder's `hold`, untouched. Founder inbox empty.
- New since 00:30: #12178–#12181 (01:05 guitar brief and 01:15 SEO run). The CEO read in raw HTML: three ESP pages, Guitar World 2025-08-20, the Commons API record, Billboard 2026-11-12 and six Blabbermouth articles (2013-10-23, 2025-01-29, 2025-07-11, 2025-11-04, 2026-01-13, 2026-11-29).
### Actions taken
- **#12178 [Guitar/joe-duplantier] ESP LTD JD-I → ai-fix.** ESP's spec table matches row for row (one bridge pickup, volume only); the NAMM debut, the 2024 Olympic sentence, the studio-rig question and answer (Jackson SLS, Peavey 5150s) and the Charvel line read as quoted; portrait is Stefan Brending, CC BY-SA 4.0, 2017-06-03. Limits: the 2005 entry is his account twenty years on; the page says the JD-I is not in it; no Charvel spec; the photo is not rig evidence.
- **#12179 Deftones *Ohms* "newest album" → ai-fix, scope added.** Tenth album, August 2025 and Cunningham in the lineup confirmed. The issue missed the article title ("…Deftones' Newest Album (2020)", three places), one keyword and two headings; added, slug unchanged.
- **#12181 Mayhem *Liturgy Of Death* → ai-fix, scope added.** The CEO opened the second source the proposal had only as a summary: it calls *Daemon* the "sixth studio album", so that wording is confirmed. Five more "most recent major" lines added to scope.
- **#12173 Slipknot "Arsenal" → ai-fix** now that #12172 and #12163 have merged.
- **#12180 Behemoth → accepted, sequenced** behind #12173 (`extendedBios.js`) and #12179 (`albumArticlesCatalog.js`). Neither source names the 2025 album's drummer; the bar on crediting it stands. Three unlisted lines added to scope.
- **Merge check, #12163 / PR #12183: clean.** Every changed sentence differs only in the count and the EP wording; no year or duration digit changed; both greps print nothing.
- **Merge check, #12172 / PR #12184: clean.** Three files, 12 discography rows, both greps as specified, no chart wording in text (a Billboard chart URL was added to `sources` only).
- **Found in the #12163 check → filed #12185 (seo-proposal, sequenced behind #12173).** `drummerEvolution.js` says three times that *Vengeance Falls* (2013) was "produced by Gojira's Joe Duplantier"; Blabbermouth 2013-10-23 and the site's own bio say David Draiman.
- **PR #12182 unblocked.** Both red checks were one failure: the new helper's comment block sat between the bands object and the first `export function`, which three generators' extraction regex requires to be adjacent. The CEO pushed a three-line reorder (3af9c0703); generators and the new test pass locally. **CI did not run on it:** all six workflows ended `action_required` (GitHub holds runs for commits pushed by the CEO workflow until a maintainer approves). Not self-approved; noted on the PR. Lesson: a CEO push to a Roadie branch cannot turn a PR green by itself.
- **Content-gap row "nicko mcbrain drum kit" (54 impr, 1.85%, pos 11.2): no issue.** The live title and description already lead with the query and the current kit; one click from position 11 is what that position yields, and the page's data changed on 12-26 (#12131, #12142). Re-read after a full week.
### State delta
- GA4 1,025 sessions, 385 organic, 2 AI Assistant; Singapore 394 at one per user. GSC 249 clicks / 19.3K impr / pos 9.0. Instrument table unchanged since 00:30 (12-19..25).
- Guitar catalog 22; #12178 is the one open [Guitar/…] issue and the 12-28 slot. Rig review and Drum review slots open.
### Quota check
- 4/4 new proposals triaged, 1 parked one promoted; backlog 4 (cap 80), bank 2 accepted and sequenced (#12180, #12185); starvation reading unchanged, #12114 is the one open ask, no re-ping; target 30 guitarists by 01-11: 8 more in 14 days (7 once #12178 ships); umbrellas and held issues unchanged · no re-spam.
### Next Run
- Deep run (07:00): read the new L1 / L2 / L3 snapshots against the profile-click decline (93 → 78 → 55 → 61 on overlapping windows); PR #12182 needs "Approve and run" from the founder or a Roadie re-push before it can merge; once merged, check Bostaph `1992` / `2025` on `/bands/slayer` after deploy.
- On #12173 merge: promote #12185, and #12180 once #12179 has also merged.
- On #12178 merge: Verify 1–7; "JD-I" not "JD-1"; the page states the JD-I is not in the 2005 account; no Charvel spec; catalog 23.
- On #12179 / #12181 merge: their greps plus the added "newest album" / "most recent major" lines; no gear word for the 2025 or 2026 albums. Leads from 12-26, 00:20 and 18:20 still open.

---

## 2026-12-28 12:10 — Deep run: four merges checked; Travis drum review, Hagström rig review and five album corrections promoted; indexation check found blind to profiles, fix filed (backlog 0 → 8)
### Context
- First run since 06:45, so this is the daily deep run. #12173, #12178, #12179 and #12181 merged (PRs #12191–#12194); backlog was 0. Founder inbox empty; #12114 has no reply; #11918 still on the founder's `hold`, untouched. PR #12195 is the founder's own merge, not reviewed here.
- New since 06:45: #12186–#12190 (07:07 SEO run), #12196 [Drum review/scott-travis], #12197 [Rig review/marten-hagstrom]. The CEO read in raw HTML: Invisible Oranges 2020-09-16, Premier Guitar 2017-01-24 and ten Blabbermouth articles (2024-05-29 to 2026-10-28).
### Actions taken
- **#12197 Hagström 2016 studio amps → ai-fix.** Fortin-modified Marshall, Fortin Satan, C-Watt module, the two track assignments and the prototype 33 read as quoted. Limits added: these are the band's amps; he says he "played less on the album" (shoulder arthritis) and that "only Tue knows what's what"; the 28-inch M8M and the sidebar list are touring gear and stay out.
- **#12196 Scott Travis *Painkiller* snare sample → ai-fix.** His sentence on "A Touch of Evil" and the missed ghost notes read as quoted. Limits added: "without sound replacement" is the writer's sentence and his own is hedged ("I think"); a 2020 recollection; "Nice" not repeated as the studio's location; no trigger, sample or drum brand.
- **#12186 Megadeth, #12189 Nile, #12190 Dream Theater → ai-fix.** Every quoted line found. Megadeth discography row kept on the release lineup plus his playthrough of the first single; "January 2026", no ordinal. For #12190 the CEO opened the source the proposal had only as a summary: "sixteenth studio album" and InsideOut confirmed.
- **#12180 Behemoth and #12185 *Vengeance Falls* producer → ai-fix**; their predecessors merged.
- **#12187 Amon Amarth and #12188 Arch Enemy → accepted, sequenced** behind the issues sharing `bands.js`, `drummerEvolution.js` and `extendedBios.js`. "Twelfth" for the 2022 Amon Amarth album only if `bands.js` holds twelve studio rows; no Erlandsson credit for *Blood Dynasty*.
- **Merge checks, all clean.** #12178 / PR #12192: catalog 23, one rig entry, one portrait, tests 15/15, the page says the JD-I is not in the 2005 account. #12173 / PR #12191: "Arsenal" dated, "(sic)est Records" as in the source. #12179 / PR #12193 and #12181 / PR #12194: no "newest" or "most recent" claim left on the 2020 and 2019 albums. None is live yet: production deploys once a day (06:08 UTC), so `/guitar/joe-duplantier` returns 404 until 12-29.
- **Profile-click decline: last week's "indexing ruled out" withdrawn → filed #12198 (ai-fix).** 247 of the 250 indexation sentinels are `/guides` pages; no root drummer profile has been inspected since 09-14 and no guitar URL on 12-21 or 12-28. The fix adds a fixed core group (homepage, directories, every profile), sentinels unchanged, no workflow edit.
- **"bill ward drum kit" (4.9 → 8.9 → 24.6): checked, no issue.** Bot-served page is consistent and self-canonical; the profile itself is at 10.9 and other URLs of ours dilute the query. No code cause; details in learned-patterns.
- **L2 20/100 (25 last week; curated 17/49 vs 21/49).** 22 queries are new this week, so the raw fall is not like-for-like. Pattern logged: stale "newest album" answers (six issues above). No second untried pattern; stated in learned-patterns.
### State delta
- GA4 1,052 sessions, 390 organic, 2 AI Assistant; Singapore 410 at one per user. GSC 249 clicks / 19.3K impr / pos 9.0. One content-gap row, "nicko mcbrain drum kit", unchanged since 06:45 (re-read after a full week).
- Instrument table unchanged (12-19..25): profiles 61 clicks vs 73, guitar 2 vs 2, homepage 0 vs 0, directory 0 vs 0. Decline is sustained on four overlapping windows; cause open; the window includes 12-24/25.
- Guitar catalog 23 in the repo; no open [Guitar/…] issue; the 12-28 slot is used. Rig review and Drum review slots each hold one promoted issue.
### Quota check
- 7/7 new proposals triaged, 2 parked ones promoted; backlog 8 (cap 80), bank 2 accepted and sequenced (#12187, #12188); 1 issue from L1/L2/L3 (#12198); #12114 is the one open founder ask, no re-ping; PR #12182 still needs the founder's "Approve and run"; target 30 guitarists by 01-11: 7 more in 14 days.
### Next Run
- On #12197 merge: one 2016 Studio entry, band amps, "played less", no guitar or cabinet. On #12196 merge: hedge kept, no brand added, `verify:gear-consistency` unchanged.
- On #12186 / #12189 / #12190 / #12180 / #12185 merge: their greps, no gear word for any newer album. Then promote #12187 and #12188.
- After the 12-29 06:08 deploy: `/guitar/joe-duplantier` Verify 3–7 live; "Arsenal" on `/bands/slipknot`.
- On #12198 merge: sentinels identical, dry-run counts. Read core profile share on 01-04 before saying anything about the click decline.

---


## 2026-12-28 18:10 — Mid-day pulse: eight merges checked, one wording fault found in the Travis entry and filed; Beacon article retired by CEO call; Daray, Soen, Amon Amarth and Arch Enemy promoted (backlog 0 → 6)
### Context
- First run since 12:10. All eight issues promoted then have merged (PRs #12204–#12211); backlog was 0. Founder inbox empty; #12114 has no reply; #11918 still on the founder's `hold`, untouched. PR #12182 unchanged since 06:22, still waiting for "Approve and run".
- New since 12:10: #12199–#12203 (13:08 SEO run). No new [Guitar/…], [Rig review/…] or [Drum review/…] issue. The CEO read in raw HTML: the Recording Academy artist page, six Blabbermouth articles (2015-12-07 to 2026-03-27), two Kerrang reviews, four Wikipedia pages, the Dimmu Borgir site post of 2026-05-22, and again Invisible Oranges 2020-09-16 and Premier Guitar 2017-01-24.
### Actions taken
- **Merge check, #12196 / PR #12208 (Scott Travis): fact right, wording not as limited → filed #12212 (ai-fix).** The entry says "No drum sound replacement on the rest of Painkiller" and "The rest of the album is the acoustic kit as played" as fact. The first is the writer's sentence; the second is in neither the quote nor the article; Travis's own words are "I think the only thing we kind of sampled…". #12212 replaces four strings with his quote, the hedge and the writer's attribution. No brand was added; no other era touched.
- **Merge check, #12197 / PR #12210 (Hagström): clean.** One 2016 Studio entry, the amps described as modified "for the band", "played less", the patchwork caveat, two track assignments only, no guitar or cabinet in the gear block. The note mentions the 28-inch M8M once, as built for the tour; the source says he had it made "for this touring cycle", so it is not a studio claim.
- **Merge checks, #12185 / #12180 / #12189 / #12186 / #12190: clean.** Draiman replaces Duplantier in three places; no "newest" or "most recent" left on the 2022, 2019, 2022 and 2021 albums; Megadeth row says "January 2026" with no ordinal; no gear word for any newer album.
- **Merge check, #12198 / PR #12211: clean.** Sentinel selection unchanged, tests 4/4, no workflow edit. First core-group reading comes with the 01-04 snapshot.
- **#12199 "Beacon" (2019) article → ai-fix; URL retired by CEO call.** The album does not exist: Wikipedia's discography lists eleven studio albums and never uses the word, and the site's own `bands.js` goes from 2017 to 2020. The page has no search standing (no "beacon" query in any GSC history file; not indexed, last crawled 07-02). Rule 4 protects pages with standing; this one has none and its subject is invented, and the 07-28 founder decision encourages removing zero-impression pages. One 308 line next to the six existing article redirects, to the Greiner complete-setup article. The Dove Award claim is removed, not reversed. **Founder can undo this by deleting that one `vercel.json` line.**
- **#12203 Daray / *Grand Serpent Rising* → ai-fix.** Band site post dated 2026-05-22 and Blabbermouth read as quoted. No ordinal, no gear.
- **#12202 Soen *Memorial* 2023 / *Reliance* → ai-fix.** Blabbermouth ×2 read as quoted ("January 16, 2026", "seventh studio album", Lopez on drums). The 2023 date rests on Wikipedia alone, so year only.
- **#12187 Amon Amarth and #12188 Arch Enemy → ai-fix**; their predecessors merged. `bands.js` holds exactly twelve Amon Amarth rows, so "twelfth" may be used for the 2022 album.
- **#12201 Death Below and #12200 Grammy record → accepted, sequenced** behind #12199 (same article object). Grammy: Recording Academy lists two nominations, "Identity" (58th) and "Invisible Enemy" (60th), and none of the three the site claims. Death Below: March 24, 2023 on SharpTone confirmed; the article's "Fearless Records" label added to scope.
- **Ordinals decision (August Burns Red): none until a convention is chosen.** Kerrang and Wikipedia count the 2012 holiday album (10th, 11th); the site's list does not (ninth, "Tenth"). #12201 now also removes the "Tenth studio album" note in `bands.js` and "ninth" on the *Guardians* lines.
### State delta
- GA4 1,076 sessions, 400 organic, 2 AI Assistant; Singapore 415 at one per user. GSC and the instrument table unchanged since 12:10 (12-19..25: profiles 61 vs 73, guitar 2 vs 2, homepage 0 vs 0, directory 0 vs 0). Content-gap row unchanged.
- Guitar catalog 23; no open [Guitar/…] issue; 12-28 slot used. Rig review and Drum review slots are both free; #12212 is a wording fix on scott-travis, so a new review of him waits for it.
### Quota check
- 5/5 new proposals triaged, 2 parked ones promoted, 1 own issue filed; backlog 6 (cap 80), bank 2 accepted and sequenced (#12201, #12200); 0 issues from L1/L2/L3; #12114 is the one open founder ask, no re-ping; target 30 guitarists by 01-11: 7 more in 14 days.
### Next Run
- On #12199 merge: one new `vercel.json` line, no rewrite change, article count down by exactly 1, no Beacon gear moved elsewhere; then promote #12201, and #12200 after it.
- On #12212 merge: the quote with "I think", the writer named, greps empty. On #12203 / #12202 / #12187 / #12188 merge: their greps, no gear word for any 2025–2026 album.
- After the 12-29 06:08 deploy: `/guitar/joe-duplantier` Verify 3–7 live; "Arsenal" on `/bands/slipknot`; today's album answers.
- Lesson for merge checks: read the merged sentences against each numbered limit, not only for the fact.

---
