import { portraitPath } from './portraits.js';

const BASE_URL = 'https://metalforge.io';

// Confirmed against packages/frontend/data/bands.js keys (#11722) — only the
// guitarists listed here have a band with an existing /bands/<slug> page.
const BAND_SLUGS = {
  'james-hetfield': 'metallica',
  'stephen-carpenter': 'deftones',
  'jim-root': 'slipknot',
  'marten-hagstrom': 'meshuggah',
  'mark-morton': 'lamb-of-god',
  'willie-adler': 'lamb-of-god',
  'john-petrucci': 'dream-theater',
  'dave-mustaine': 'megadeth',
  'andreas-kisser': 'sepultura',
  'adrian-smith': 'iron-maiden',
  'fredrik-thordendal': 'meshuggah',
};

// Specifications describe one documented model per artist, never an inferred live or studio rig.
export const guitarists = [
  {
    slug: 'james-hetfield', name: 'James Hetfield', band: 'Metallica',
    model: 'ESP Snakebyte', strings: 6, scale: 24.75, pickups: 'EMG JH Set', bridge: 'TonePros locking TOM and tailpiece',
    dateModified: '2026-12-26',
    focus: 'Rhythm', lesson: 'Make the rests as tight as the riff',
    notes: 'The Snakebyte pairs a short scale with a fixed bridge and active pickups. Compare it with the longer Jim Root Telecaster using the same strings and tuning. The lower tension on the Snakebyte makes a heavy pick attack easier to hear as a momentary rise in pitch.',
    practice: 'Set a click to 90 BPM. Play four muted eighth notes with downstrokes, leave beat three empty, then hit an open fifth on four. Record a second pass. Listen for string noise in the gap and for the two takes drifting apart on the last chord.',
    source: 'https://www.espguitars.com/products/17032-esp-snakebyte-blks',
  },
  {
    slug: 'stephen-carpenter', name: 'Stephen Carpenter', band: 'Deftones',
    model: 'LTD SCT-607 Baritone', strings: 7, scale: 27, pickups: 'Fishman Fluence Stephen Carpenter', bridge: 'TonePros locking TOM, string-through',
    dateModified: '2026-12-18',
    focus: 'Texture', lesson: 'Keep a high note ringing over a low pulse',
    notes: 'The pickup nearest the neck sits in the middle position on this seven-string. That leaves space under the strings near the fretboard. The 27-inch scale gives the low string more tension than a conventional 25.5-inch scale at the same pitch and gauge.',
    practice: 'Fret a two-note shape on the top strings and let it ring for a bar. Add muted quarter notes on the lowest string. Rest just the edge of your palm near the lowest saddle. If the high notes die with each pulse, angle your wrist until they keep ringing.',
    source: 'https://www.espguitars.com/products/31230-sct-607-baritone',
  },
  {
    slug: 'kirk-hammett', name: 'Kirk Hammett', band: 'Metallica',
    model: 'ESP KH-2 Purple Sparkle', strings: 6, scale: 25.5, pickups: 'EMG KH Bone Breaker', bridge: 'Floyd Rose Original',
    dateModified: '2026-12-22',
    focus: 'Lead', lesson: 'Land a bend in tune before adding vibrato',
    notes: 'ESP pairs the neck-through KH-2 with a double-locking tremolo. On a floating setup, bending one string moves the bridge slightly and can pull an adjacent sustained note flat. That interaction matters when playing two-note bends.',
    practice: 'Sound the 12th fret of the high E string. On the B string, bend fret 15 up a whole step to match it. Let both notes ring and listen for a slow pulse. Adjust the bend until that beating disappears, then repeat with a narrow vibrato.',
    source: 'https://www.espguitars.com/products/20549-kh-2',
  },
  {
    slug: 'jim-root', name: 'Jim Root', band: 'Slipknot',
    model: 'Fender Jim Root Telecaster', strings: 6, scale: 25.5, pickups: 'EMG 81 bridge / 60 neck', bridge: 'String-through hardtail',
    dateModified: '2026-12-20',
    focus: 'Rhythm', lesson: 'Find the edge of the palm mute',
    notes: 'The Telecaster layout here is unusually spare. A single volume knob and a three-way switch control two active humbuckers. With no tone knob in the circuit, pick position and palm pressure become particularly handy ways to shape the attack mid-riff.',
    practice: 'On the bridge pickup, alternate an open low string with a muted pair of sixteenths. Move your palm from the bridge toward the neck a few millimetres per bar. Mark where you can still name the pitch. Repeat on the neck pickup without touching the gain.',
    source: 'https://www.fender.com/products/jim-root-telecaster',
  },
  {
    slug: 'marten-hagstrom', name: 'Mårten Hagström', band: 'Meshuggah',
    model: 'Ibanez M80M', strings: 8, scale: 29.4, pickups: 'Lundgren Model M8P', bridge: 'FX Edge III-8',
    dateModified: '2026-12-18',
    focus: 'Rhythm', lesson: 'Displace a three-note accent over four beats',
    notes: 'The Meshuggah signature M80M has one passive ceramic bridge pickup and a 29.4-inch scale. Ibanez lists a low F in its factory tuning. With this much range, even quiet sympathetic vibration from the unused lower strings can blur a high chord.',
    practice: 'Tap four steady quarter notes with your foot and pick eighth notes in groups of three. Accent only the first stroke of each group. Carry the pattern across the bar line for three bars. The accent returns to beat one at the start of bar four. Play it again one string higher while muting the lowest string.',
    source: 'https://www.ibanez.com/usa/products/detail/m80m_1p_04_f.html',
  },
  {
    slug: 'alexi-laiho', name: 'Alexi Laiho', band: 'Children of Bodom',
    model: 'ESP E-II Alexi Ripped', strings: 6, scale: 25.5, pickups: 'EMG HZ F-H2 bridge / S2 neck', bridge: 'Floyd Rose Original',
    dateModified: '2026-12-19',
    focus: 'Lead', lesson: 'Balance picked notes and pull-offs',
    notes: 'This offset V adds a stacked neck pickup to the familiar bridge humbucker layout. Both pickups are passive. Switching between them while keeping the amp settings fixed makes it easier to hear which part of a fast run comes from the pick attack.',
    practice: 'Play frets 12, 15, 14 and 12 on the high E as four even sixteenths. Pick every note for two bars. Next, pick only the first two and pull off the last two. Match the volume of both versions on a clean sound before adding distortion.',
    source: 'https://www.espguitars.com/products/27138-e-ii-alexi-ripped',
  },
  {
    slug: 'gus-g', name: 'Gus G.', band: 'Firewind',
    model: 'Jackson USA Signature Gus G. San Dimas', strings: 6, scale: 25.5,
    pickups: 'Blackfire Pickups Titan Humbucker (bridge & neck)', bridge: 'Gotoh Custom 510 synchronized tremolo',
    dateModified: '2026-12-21',
    focus: 'Lead', lesson: 'Shape tone with your pick hand, not a knob',
    notes: 'The San Dimas pairs Gus G.’s Blackfire Titan humbuckers with only a single volume knob and a three-position blade switch — no tone control and no coil-split. Compare that to Jim Root’s similarly spare Telecaster, which drops the tone knob too but swaps this guitar’s vintage-style Gotoh 510 synchronized tremolo for a fixed string-through bridge. On a synchronized (non-locking) tremolo, gentle bar dips return cleanly, but pushing it hard enough to slacken all six strings risks them settling back out of tune together, since there’s no locking nut or saddle clamps to hold intonation.',
    practice: 'Set a clean tone on the bridge pickup. Hold a power chord and tap the bar down just enough to drop the pitch a quarter step, then let it return to center. Repeat for eight bars, listening for any string that settles back sharp or flat. Then switch to the neck pickup and play the same phrase again, this time softening the attack by rolling the volume knob back to about 7 instead of changing pickups.',
    source: 'https://www.jacksonguitars.com/products/usa-signature-gus-g-san-dimas',
  },
  {
    slug: 'synyster-gates', name: 'Synyster Gates', band: 'Avenged Sevenfold',
    model: 'Schecter Synyster Custom-S', strings: 6, scale: 25.5,
    pickups: 'SCHECTER USA Synyster Gates Signature Humbucker (bridge) / Sustainiac (neck)', bridge: 'Floyd Rose 1500 Series',
    dateModified: '2026-12-24',
    focus: 'Lead', lesson: 'Use the Sustainiac to hold a note, not your pick hand',
    notes: 'The Custom-S pairs a passive bridge humbucker with a Sustainiac driver at the neck instead of a second pickup — an electromagnetic feedback loop, not a magnet reading string vibration. Flip its mode switch on and a fretted note keeps ringing on its own, unlike the fully passive two-humbucker layout on Alexi Laiho\'s E-II Alexi Ripped. That changes what "sustain" means on a held bend or long note: it does not decay until the switch is turned back off.',
    practice: 'Fret a single note on the high E string with the Sustainiac set to Fundamental mode and switched on. Pick it once, let go of the string, and count how many full bars it keeps ringing without fading. Switch the Sustainiac off and repeat the same note, counting again. Then play a fast descending run and flip the Sustainiac on right as the last note starts to decay, catching it before it dies out.',
    source: 'https://www.schecter-guitars.de/en/guitars/signature-guitar-models/synyster-custom-s',
  },
  {
    slug: 'nita-strauss', name: 'Nita Strauss', band: 'Alice Cooper',
    model: 'Ibanez JIVA10', strings: 6, scale: 25.5,
    pickups: 'DiMarzio Pandemonium (bridge/neck) / True Velvet (middle)', bridge: 'Edge-Zero II double-locking tremolo',
    dateModified: '2026-12-25',
    focus: 'Lead', lesson: 'Change pickup position between the riff and the response',
    notes: 'The JIVA10 pairs two ceramic DiMarzio Pandemonium humbuckers with a single DiMarzio True Velvet single-coil in the middle, chosen with a conventional 5-way switch — the only true single-coil voice anywhere in this catalog that isn’t a coil-split. The Edge-Zero II floating tremolo rides on a locking nut, the same style of system Kirk Hammett and Alexi Laiho use, but Strauss keeps hers in standard tuning rather than a drop tuning.',
    practice: 'Set a clean, mid-gain tone on position 3 (the middle single-coil) at 100 BPM. Play a two-bar legato phrase: hammer-on, pull-off and hammer-on again across three frets on one string. Flip to position 1 (bridge humbucker) for a two-bar answering phrase of picked sixteenth notes at the same pitch. Loop both halves back to back and listen for the output jumping between the single-coil and the humbucker; back off the humbucker phrase’s pick attack until the two halves sit at the same volume.',
    source: 'https://www.ibanez.com/usa/products/detail/jiva10_1p_03.html',
  },
  {
    slug: 'matt-heafy', name: 'Matt Heafy', band: 'Trivium',
    model: 'Epiphone Matt Heafy Les Paul Custom Origins', strings: 6, scale: 24.75,
    pickups: 'Fishman MKH Fluence Alnico (neck) / Ceramic (bridge), each push/pull 3-voice', bridge: 'LockTone Tune-O-Matic and stopbar tailpiece',
    dateModified: '2026-12-18',
    focus: 'Rhythm', lesson: 'Switch a pickup’s voice, not your pick attack, to open space in a riff',
    notes: 'The Origins pairs two Fishman MKH Fluence pickups, each wired to a push/pull pot for three voices per pickup — a vintage single-coil-like voice, a modern active voice and a hotter third voice — with no separate tone knob in the circuit. Gus G.’s San Dimas settles for one fixed 3-way blade switch with no coil-split at all, and Synyster Gates’s Custom-S trades a second pickup entirely for a Sustainiac driver. At 24.75 inches, the Origins’s scale sits well short of the 27- and 29.4-inch baritones elsewhere in this catalog, trading low-string tension for a looser, easier bend.',
    practice: 'Set a click at 140 BPM. Pull the bridge pickup’s push/pull knob out for its hottest voice and palm-mute a steady eighth-note gallop on the low E string for two bars. Push the knob back in for the cleanest voice and repeat the identical two bars without changing your pick attack. Compare the two takes and listen for how much of the edge came from the pickup voicing rather than your hand, then try to match the hot voice’s loudness by digging in harder on the clean one.',
    source: 'https://www.gibson.com/products/epiphone-matt-heafy-les-paul-custom-origins-ebony',
  },
  {
    slug: 'mark-morton', name: 'Mark Morton', band: 'Lamb of God',
    model: 'Gibson Mark Morton Les Paul Modern Quilt', strings: 6, scale: 24.75,
    pickups: 'Mark Morton Signature Rhythm (neck) / Lead (bridge) humbuckers',
    bridge: 'Aluminum Nashville Tune-O-Matic and stop bar',
    dateModified: '2026-12-19',
    focus: 'Rhythm', lesson: 'Change the string gauge, not the guitar, when the tuning drops',
    notes: 'Gibson builds the Mark Morton Les Paul Modern Quilt on a 24.75-inch scale with a mahogany body, a quilted maple top, a SlimTaper mahogany neck and an ebony fingerboard with 22 medium jumbo frets. Its two signature humbuckers both use ceramic magnets, with the Lead pickup at the bridge wound hotter than the Rhythm pickup at the neck, and they run through plain volume and tone controls and a 3-way toggle with no push/pull functions. That makes it the simplest circuit of the three 24.75-inch guitars in this catalog: James Hetfield’s Snakebyte uses active EMGs and Matt Heafy’s Origins gives each pickup three switchable voices. In his 2026 rig rundown Morton keeps that short scale for drop D, drop C# and drop C and moves to a heavier Stringjoy set each time the tuning falls, from .0095–.050 to .010–.052 to .012–.054, so the low string does not go slack as the pitch comes down.',
    practice: 'Tune to drop D and set a click to 120 BPM. Palm-mute steady eighth notes on the open low string for four bars and record it. Without changing strings, lower that string a whole step to C and record the same four bars with the same pick attack. Play the takes back to back. Listen for each note starting sharp and settling, and for the attacks blurring together on the slacker string. Then lighten your pick attack on the low take until the pitch holds steady, and note how much volume you had to give up. A heavier set for the lower tuning is what lets you keep the harder attack.',
    source: 'https://www.gibson.com/products/gibson-mark-morton-les-paul-modern-quilt-translucent-ebony-burst-satin',
  },
  {
    // formerBand: Loomis left Arch Enemy (reported 2024-01-02), so no memberOf is emitted for him.
    slug: 'jeff-loomis', name: 'Jeff Loomis', band: 'ex-Arch Enemy, ex-Nevermore', formerBand: true,
    model: 'Jackson Pro Series Signature Jeff Loomis Soloist SL7', strings: 7, scale: 26.5,
    pickups: 'Seymour Duncan Jeff Loomis Signature Blackouts (active, neck and bridge)',
    bridge: 'Floyd Rose 1500 Series double-locking tremolo',
    dateModified: '2026-12-23',
    focus: 'Lead', lesson: 'Change pickups mid-phrase without losing the downbeat',
    notes: 'Jackson builds the SL7 as a seven-string Soloist on a 26.5-inch scale, with a basswood body under a sandblasted ash top and a three-piece maple neck that runs through the body with graphite reinforcement. That scale sits between the 25.5-inch six-strings in this catalog and Stephen Carpenter’s 27-inch baritone, the only other seven-string here. Where Carpenter’s guitar has a fixed bridge, the SL7 carries a recessed Floyd Rose 1500 Series double-locking tremolo. Two active Seymour Duncan Jeff Loomis Signature Blackouts run through one volume knob and a three-way toggle, with no tone control. In a 2022 Guitar World interview Loomis said he changes pickups constantly during leads and wants the selector close to his picking hand, and that he cleans the sound up by backing off the guitar volume or the amp gain.',
    practice: 'Set a click to 100 BPM and use a distorted sound on the bridge pickup. Palm-mute eighth notes on the low B string for two bars. On the last eighth note, flip the toggle to the neck pickup and play a two-bar legato phrase of hammer-ons and pull-offs above the 12th fret on the top two strings. Flip back to the bridge pickup and land the first muted note exactly on beat one. Loop it until the switch makes no gap. Then roll the guitar volume back to about half and play only the rhythm bars. Listen for how much clearer each note on the low string becomes, and do not touch the amp.',
    source: 'https://www.jacksonguitars.com/products/pro-series-signature-jeff-loomis-soloist-sl7',
  },
  {
    slug: 'john-petrucci', name: 'John Petrucci', band: 'Dream Theater',
    model: 'Ernie Ball Music Man Majesty', strings: 6, scale: 25.5,
    pickups: 'DiMarzio Rainmaker (neck) / Dreamcatcher (bridge) humbuckers and Fishman Powerbridge piezo',
    bridge: 'Custom John Petrucci Music Man floating tremolo with Fishman Powerbridge piezo saddles',
    dateModified: '2026-12-18',
    focus: 'Lead', lesson: 'Switch between the piezo and magnetic voices without losing the downbeat',
    notes: 'Music Man builds the six-string Majesty on a 25.5-inch scale around a Honduran mahogany neck that runs through the body, with an ebony fingerboard at a 17-inch radius and 24 medium jumbo stainless steel frets. The body is okoume with a maple top or basswood, depending on the finish. It shares its scale with the Kirk Hammett, Alexi Laiho and Nita Strauss guitars in this catalog, all of which carry double-locking tremolos, but it is the only guitar here with a second kind of pickup: the saddles of its floating tremolo are Fishman Powerbridge piezo elements, alongside a DiMarzio Rainmaker humbucker at the neck and a Dreamcatcher at the bridge. One three-way toggle chooses the humbuckers, a second chooses magnetic, piezo or both, and a button in the back cavity sets mono or stereo output. The volume knob is a push/push switch for an active gain boost, which Music Man’s page puts at up to 20 dB, and the push/push tone knob changes how the two humbuckers combine. Premier Guitar reports that the 6-, 7- and 8-string Majesty models were all used to record Parasomnia; this profile documents the six-string only.',
    practice: 'Set a click to 90 BPM. With the second toggle on piezo, or on your cleanest sound, pick a four-bar arpeggio of your own in eighth notes and let every note ring. On the last eighth note of bar four, flip to the bridge humbucker and palm-mute eighth notes on the low string for four bars. Flip back and land the first clean note exactly on beat one. Record eight passes. Listen for a gap or a late note at each switch, and for how far the level jumps between the two voices; even them out with your pick attack before touching a knob. Without a piezo, run the same drill between a clean and a driven amp channel.',
    source: 'https://www.music-man.com/instruments/guitars/the-majesty',
  },
  {
    slug: 'dave-mustaine', name: 'Dave Mustaine', band: 'Megadeth',
    model: 'Gibson Dave Mustaine Flying V EXP', strings: 6, scale: 25.5,
    pickups: 'Dave Mustaine Signature Seymour Duncan Thrash Factor set (neck and bridge)',
    bridge: 'Nashville Tune-O-Matic and Stop Bar tailpiece',
    dateModified: '2026-12-19',
    focus: 'Rhythm', lesson: 'Keep the riff steady while your voice does something else',
    notes: 'Gibson built the production Dave Mustaine Flying V EXP with a mahogany body and a glued-in mahogany SlimTaper neck on a 25.5-inch scale, with an ebony fingerboard that Gibson describes as compound-radius, 24 medium jumbo frets and an Explorer-style headstock. That sets it apart from the other Tune-O-Matic guitars in this catalog: James Hetfield’s Snakebyte, Matt Heafy’s Origins and Mark Morton’s Les Paul Modern are all 24.75 inches. It is also the reverse of most of the 25.5-inch six-strings here, which carry tremolos; only Jim Root’s Telecaster shares the long scale with a fixed bridge. The Thrash Factor humbuckers at the neck and bridge run through two volume knobs, one master tone and a three-way toggle; Gibson lists “Custom Dave Mustaine Wiring” without saying what it changes. The spec table gives .010–.046 strings from the factory. Premier Guitar reports heavier Cleartone sets on Mustaine’s 2022 tour guitars: .010–.052 for standard tuning and .011–.054 for D standard. Gibson’s page for the Antique Natural finish, the source for these specifications, is now kept for reference only.',
    practice: 'Set a click to 120 BPM. Write a two-bar figure of your own in palm-muted eighth notes on the low string and loop it. Pass one: play it without speaking. Pass two: count the beats aloud, “one, two, three, four,” while you play. Pass three: speak any sentence in a rhythm that does not follow your picking hand, starting off the beat and holding a word across a bar line. Record all three passes. Listen for the picking rushing when your voice enters, for the mutes opening up into ringing notes, and for accents creeping onto the syllables you stress. Repeat pass three until it sounds like pass one with a voice on top.',
    source: 'https://www.gibson.com/products/gibson-dave-mustaine-flying-v-exp-antique-natural',
  },
  {
    slug: 'gary-holt', name: 'Gary Holt', band: 'Exodus',
    model: 'ESP LTD GH-600', strings: 6, scale: 24.75,
    pickups: 'EMG 81 (bridge) / EMG 89R (neck, coil split on the neck volume), active',
    bridge: 'Floyd Rose 1000 with locking nut',
    dateModified: '2026-12-20',
    focus: 'Rhythm', lesson: 'Go from a muted low-string riff to a wide bend on a thin string and land back in time',
    notes: 'ESP lists the LTD Signature Series GH-600 as a single-cut based on its Eclipse body style, with a 24.75-inch scale, a Floyd Rose 1000 and a locking 42 mm nut. That makes it the only 24.75-inch guitar in this catalog with a locking tremolo: James Hetfield’s Snakebyte, Matt Heafy’s Origins and Mark Morton’s Les Paul Modern share the short scale but all use Tune-O-Matic-style fixed bridges, and the other Floyd Rose guitars here are 25.5 inches or longer. The construction is set-thru, with a three-piece mahogany neck in a Thin U contour joined to a mahogany body, and a Macassar ebony fingerboard with a 350 mm radius and 22 extra-jumbo frets. The two active pickups are not a matched pair in function: the bridge is a plain EMG 81, while the neck EMG 89R splits when you pull the neck volume knob. ESP’s control layout lists two volumes and a toggle switch, and nothing else. The Black finish carries red binding on the body, neck and headstock and red pickup covers, with black hardware and Grover tuners. The factory strings are D’Addario XL120, .009–.042. Premier Guitar reports heavier-bottomed sets on Holt’s 2022 tour guitars, .009–.052 and .009–.060, so the top string stays light while the low strings get much thicker.',
    practice: 'Set a click to 110 BPM. Play two bars of your own palm-muted eighth notes on the lowest string. On beat one of bar three, bend a note on the G or B string up a whole step, hold it for two beats and release it over the next two. Return to the muted figure on the following downbeat. Record eight passes. Listen for the bend arriving flat, for the first muted note after the bend landing late, and for the low string ringing open underneath the bend. Then repeat the eight passes using the neck pickup for the bend only, split if your guitar has a coil split, and switch back to the bridge pickup before the muted figure returns.',
    source: 'https://www.espguitars.com/products/13424-gh-600',
  },
  {
    slug: 'willie-adler', name: 'Willie Adler', band: 'Lamb of God',
    model: 'ESP Will Adler Warbird Distressed', strings: 6, scale: 24.75,
    pickups: 'Fishman Fluence Will Adler signature set (neck and bridge), active, second voice on the tone-knob pull',
    bridge: 'TonePros locking TOM and tailpiece',
    dateModified: '2026-12-21',
    focus: 'Rhythm', lesson: 'Keep a triplet gallop clean while you skip a string',
    notes: 'ESP lists the Will Adler Warbird Distressed as a neck-thru guitar on a 24.75-inch scale, with a mahogany body, a maple top, a three-piece maple neck in a Thin U contour and an ebony fingerboard with a 305 mm radius and 22 extra-jumbo frets. The nut is bone, 43 mm wide, the tuners are Sperzel locking units and the bridge is a TonePros locking TOM and tailpiece, the same bridge description ESP gives James Hetfield’s Snakebyte at the same scale. ESP says the guitar is built in its Custom Shop in Japan and that the black finish, the gold Warbird graphic and the gold hardware are all deliberately distressed. It is the second Lamb of God guitar in this catalog, and both are 24.75-inch fixed-bridge single-cuts from different makers: Mark Morton’s Gibson has a mahogany neck and plain volume and tone controls with no push/pull, while Adler’s ESP runs a maple neck straight through the body and wires two active Fishman Fluence Will Adler pickups to two volumes, one push/pull tone and a toggle. ESP’s table says pulling the tone knob selects Voice 2 on both pickups; it does not describe either voice, so neither is described here. Gary Holt’s GH-600, the other ESP single-cut here at this scale, is set-thru with a three-piece mahogany neck, and Stephen Carpenter’s LTD is the other ESP-built guitar in the catalog with signature Fluence pickups. Two points are documented about Adler’s pickups and no source dates the move between them: his main stage guitar in Premier Guitar’s 2012 rundown carried passive Seymour Duncan JB and ’59 humbuckers, and this signature model carries the active Fluence set. ESP’s factory-string line is left out because it names a seven-string set while ESP’s own photos show a six-string guitar.',
    practice: 'Set a click to 100 BPM. For two beats, play palm-muted eighth-note triplets on the lowest string. On beat three, lift the mute and play two eighth notes on the third-lowest string, skipping the string in between, then drop back to the muted triplets on beat four. Loop the bar four times and record six passes. Listen for three things: the skipped string sounding, the triplets tightening into a shuffle, and the first muted note after the skip landing late. Then record six more passes with a spare fretting-hand finger resting lightly on the skipped string, and compare the two sets of recordings. The drill follows what Adler told Premier Guitar in 2020 he concentrates on: keeping chugs and triplets clean without hitting the other strings.',
    source: 'https://www.espguitars.com/products/9456-will-adler-warbird-dist-blk',
  },
  {
    slug: 'andreas-kisser', name: 'Andreas Kisser', band: 'Sepultura',
    model: 'Jackson Pro Series Signature Andreas Kisser Soloist', strings: 6, scale: 25.5,
    pickups: 'EMG 81 (bridge only), active, single volume control',
    bridge: 'Floyd Rose 1000 Series double-locking tremolo, recessed',
    dateModified: '2026-12-22',
    focus: 'Rhythm', lesson: 'Shape the riff with your picking hand and one volume knob',
    notes: 'Jackson lists the Pro Series Signature Andreas Kisser Soloist with a nyatoh body and a maple neck that runs through the body, with graphite reinforcement and a scarf joint, on a 25.5-inch scale. The bound ebony fingerboard has a 12-to-16-inch compound radius, 24 jumbo frets and pearloid sharkfin inlays. The electronics are as short as a spec table gets: one EMG 81 at the bridge, one volume knob, and “N/A” in the switching row. There is no neck pickup, no selector and no tone control. The other guitars in this catalog with a single volume and no tone knob, Jim Root’s Telecaster, Gus G.’s San Dimas and Jeff Loomis’s SL7, all carry two pickups and a selector; Mårten Hagström’s eight-string Ibanez M80M is the only other guitar here listed with a single bridge pickup. Root’s Telecaster puts the same EMG 81 at the bridge on the same scale, with a hardtail and a neck pickup. Gary Holt’s GH-600 pairs an EMG 81 with the same Floyd Rose 1000 series, but adds a neck pickup on a 24.75-inch scale. This is the second Jackson Soloist here after Loomis’s seven-string SL7, which is 26.5 inches with a Floyd Rose 1500, and the third Jackson after the Gus G. San Dimas. The tremolo is recessed, with a Floyd Rose 1000 Series locking nut 1.6875 inches wide. Jackson names the finish Quadra. The table gives nickel-plated steel .009–.042 strings from the factory; Premier Guitar’s 2017 gear list gives Kisser’s SG signature sets as .010–.036, .013–.060 and .013–.056, and no source here says what he fits to this model. Kisser told Guitar World in 2023 that the single pickup “is the Sepultura sound”, and that the guitar he takes on the road is his original, one of two made for him in the USA, not this production model.',
    practice: 'This is our drill, not a documented Kisser routine. It starts from two things the sources do say: the guitar has one bridge pickup and one volume knob, and in 2017 he described plugging straight into the amp with no distortion pedal and no boost for leads. Use one bridge-pickup sound, set the amp gain once and leave it alone. Set a click to 120 BPM. Play two bars of your own palm-muted eighth notes on the lowest string, two bars of the same notes unmuted, then a four-bar lead phrase of your own on the top three strings with no pedal switched in. Record six passes. Listen for the unmuted bars jumping in level, for the lead dropping behind the rhythm level, and for noise in the change between sections. Then record six more passes with the guitar volume rolled back for the muted bars and opened fully for the lead, and compare the two sets.',
    source: 'https://www.jacksonguitars.com/products/pro-series-signature-andreas-kisser-soloist-ebony-fingerboard-quadra',
  },
  {
    slug: 'adrian-smith', name: 'Adrian Smith', band: 'Iron Maiden',
    model: 'Jackson USA Signature Adrian Smith San Dimas SD', strings: 6, scale: 25.5,
    pickups: 'DiMarzio Super Distortion DP100 (bridge) / Samarium Cobalt Noiseless single-coil (middle and neck)',
    bridge: 'Floyd Rose Original double-locking tremolo',
    dateModified: '2026-12-23',
    focus: 'Lead', lesson: 'Double a melody an octave down and keep the two takes in tune',
    notes: 'Jackson lists the USA Signature Adrian Smith San Dimas SD with an alder body in its San Dimas Style 1 shape and a bolt-on quartersawn maple neck with graphite reinforcement and a hand-rubbed urethane finish, on a 25.5-inch scale. The ebony fingerboard has a 12-to-16-inch compound radius, 22 jumbo frets and abalone dot inlays, and the truss rod adjusts at a wheel on the heel. The electronics are what set it apart here: a DiMarzio Super Distortion DP100 humbucker at the bridge, a Samarium Cobalt Noiseless single-coil in both the middle and neck positions, one volume, one tone and a five-position blade that selects bridge, bridge and middle, middle, middle and neck, or neck. Jackson’s own page calls that HSS layout “an atypical configuration for Jackson”. It is the only HSS guitar in this catalog. Nita Strauss’s Ibanez JIVA10 is the other three-pickup guitar with a five-way switch, but it puts humbuckers at both ends and a single-coil in the middle. It is the fourth Jackson here and the second San Dimas, and the two share little beyond the name and scale: Gus G.’s has two humbuckers, a three-position blade, one volume and a non-locking Gotoh tremolo. The other three Jacksons, Gus G.’s San Dimas, Jeff Loomis’s SL7 and Andreas Kisser’s Soloist, all have a volume knob and no tone control; this one has both. The bridge is a Floyd Rose Original double-locking tremolo with a Floyd Rose Original locking nut 1.625 inches wide, where Kisser’s Soloist and Gary Holt’s GH-600 use the Floyd Rose 1000 and Loomis’s SL7 the 1500. Against Kisser’s Soloist the build differs at each step: bolt-on against neck-through, 22 frets against 24, and a narrower nut than his 1.6875 inches. The table lists a 1-ply white pickguard, black hardware, Jackson sealed die-cast tuners, a licensed Fender Stratocaster headstock and a Snow White finish. Factory strings are nickel-plated steel, .009–.042; no source here says what Smith fits. Premier Guitar’s 2015 gear list for him has his signature San Dimas in ebony- and maple-fingerboard versions beside a goldtop Gibson Les Paul and a Jackson King V, and in that interview he confirmed he was playing “signature Jacksons and a goldtop Les Paul”. Nothing read for this profile shows that those 2015 guitars match today’s product page spec for spec.',
    practice: 'This is our drill, not a documented Smith routine, and the pickup choices are ours. It starts from two things he told Premier Guitar in 2015: that three guitars on one track can turn “a bit of a sour sound” unless intonation is watched, and that for harmonies he usually adds a low octave instead of a third. Check your tuning and the 12th-fret intonation on the strings you will use. Set a click to 100 BPM. Record an eight-bar melody of your own on the G and B strings above the 9th fret, on the neck or middle pickup. Then record the same melody one octave lower on the D and A strings with the bridge pickup, and play both takes back together. Listen for beating on the long notes, for the low take rushing the position shifts, and for vibrato that differs in speed between the takes. Record the low take three more times, first with no vibrato at all, then matching the vibrato of the high take, and compare. Finally, replace the low octave with a line a third above the melody in the same key and note what changes.',
    source: 'https://www.jacksonguitars.com/products/usa-signature-adrian-smith-san-dimas-sd',
  },
  {
    // formerBand: Loureiro announced his departure from Megadeth (reported 2023-11-20), so no memberOf is emitted for him.
    slug: 'kiko-loureiro', name: 'Kiko Loureiro', band: 'ex-Megadeth', formerBand: true,
    model: 'Ibanez KIKO100', strings: 6, scale: 25.5,
    pickups: 'DiMarzio KIKO original HSH (ceramic humbuckers, alnico middle single-coil)',
    bridge: 'Ibanez Edge tremolo with locking nut',
    dateModified: '2026-12-24',
    focus: 'Lead', lesson: 'Bend to pitch on the scalloped frets without squeezing the note sharp',
    notes: 'Ibanez lists the KIKO100 with an alder body under a flamed maple top and a five-piece maple and walnut neck on a 25.5-inch scale, in Transparent Ruby Red with Cosmo black hardware and Gotoh machine heads. The rosewood fingerboard has a 430 mm radius and 24 jumbo frets, and it is scalloped from the 19th to the 24th fret, which Ibanez says is “for easier high note bending and tapping”. No other guitar in this catalog is listed with a scalloped fingerboard. The neck is 42 mm wide at the locking nut and 57 mm at the 24th fret, and 20 mm thick at the first fret. It is the third Ibanez here after Mårten Hagström’s M80M and Nita Strauss’s JIVA10, and the second guitar with a humbucker at each end and a single-coil between them, after the JIVA10. All three DiMarzio KIKO original pickups are passive: the humbuckers are ceramic and the middle single-coil is alnico. Ibanez describes the humbuckers as having “medium output and a balanced sound in terms of frequency response”, and says the single-coil is “more powerful and warmer-sounding than a typical vintage single-coil” so that it balances with them. The controls are one volume, one tone and a five-way selector, and pulling the volume knob engages a coil tap. Ibanez’s wiring description has a detail worth knowing before you use it. With the tap off, the fourth position pairs the middle pickup with the neck-side coil of the bridge humbucker. With the tap on, the same position pairs it with the bridge-side coil, so one switch position gives two different coil spacings, and the bridge position alone becomes the bridge-side coil. The second position does not change: it is the neck-side coil of the neck pickup with the middle pickup either way. The bridge is an Ibanez Edge tremolo, where the Jackson and ESP tremolo guitars here carry Floyd Rose units. The factory strings are D’Addario EXL110, .010–.046, in standard tuning. Premier Guitar’s 2022 rundown of Megadeth’s tour shows Loureiro, who left the band in 2023, with a KIKO100 that the magazine says was built by Ibanez’s L.A. Custom Shop, beside a KIKO200, through a Neural DSP Quad Cortex; that stage guitar is not the production model documented here.',
    practice: 'This is our drill, not a documented Loureiro routine. It starts from one thing Ibanez says: frets 19 to 24 are scalloped for easier high-note bending and tapping. With less wood under the fingertip, pressing harder may pull a note sharp, and the first step lets you measure that on your own guitar. Tune, then leave the tuner on. Play fret 17 on the high E string, pressing normally and then as lightly as will still sound the note, and watch how far the pitch moves. Do the same at fret 20. Set a click to 70 BPM. On the B string, bend fret 20 up a whole step, hold it for two beats, then play fret 22 straight and compare the two pitches. Repeat the bend from frets 19, 21 and 22, checking each against the fret two higher, four clean repetitions each. Add a slow vibrato only after the bend has settled on pitch. Finish with four bars of picking-hand taps at fret 24, pulled off to frets 19 and 21, and listen for tapped notes that land sharp. On a guitar without scalloped frets, run the same drill and compare what the tuner shows.',
    source: 'https://www.ibanez.com/usa/products/detail/kiko100_00_05.html',
  },
  {
    // formerBand: Mr. Big played its final show on 2025-02-25 per Blabbermouth 2025-10-29, so no memberOf is emitted.
    slug: 'paul-gilbert', name: 'Paul Gilbert', band: 'Mr. Big', formerBand: true,
    model: 'Ibanez FRM350', strings: 6, scale: 24.75,
    pickups: 'DiMarzio Air Classic humbucker (neck and bridge)',
    bridge: 'Gibraltar Performer bridge with Quik Change Classic tailpiece',
    dateModified: '2026-12-25',
    focus: 'Lead', lesson: 'Pick up a slide in the middle of a phrase and land the first note in tune',
    notes: 'Ibanez lists the FRM350, Paul Gilbert’s signature guitar, in black with gold hardware, with an okoume body and a three-piece okoume and maple neck that is set into the body, on a 628 mm (24.75-inch) scale. It is the fourth Ibanez in this catalog and the only one on that shorter scale: Mårten Hagström’s M80M, Nita Strauss’s JIVA10 and Kiko Loureiro’s KIKO100 are all longer. The bound ebony fingerboard has 22 narrow, tall frets, acrylic and abalone block inlays and a 305 mm radius, a rounder curve than the KIKO100’s 430 mm. The neck is 43 mm wide at the Graph Tech nut and 58 mm at the 22nd fret, and 22 mm thick at the first fret and 24 mm at the twelfth, where the KIKO100 is 20 mm at the first. The bridge is fixed: a Gibraltar Performer bridge with a separate Quik Change Classic tailpiece, where the JIVA10 and KIKO100 carry tremolos. The electronics are plain. Two DiMarzio Air Classic humbuckers, both passive with alnico magnets, sit at the neck and bridge with no middle pickup, and Ibanez says the Air Classic “combining vintage voicing with modern technology delivers an incredible touch-sensitive sound”. A three-way selector gives neck, both or bridge, and Ibanez’s wiring description lists no coil split. The control layout is unusual: Ibanez places the pickup selector “near the knee cutout on the lower part of the body”, followed by a tone knob and a volume knob. One feature appears on no other guitar in this catalog. In Ibanez’s words, “A magnet is embedded under the pickguard to hold a slide and allow you to switch quickly to slide playing.” The factory strings are D’Addario EXL110, .010–.046, in standard tuning. The dated rig below does not include this guitar. Premier Guitar’s 2017 rundown of Gilbert’s touring rig with Mr. Big shows an Ibanez FRM150 as his main guitar, with Air Classic humbuckers at the neck and bridge plus a DiMarzio Area 67 in the middle that the FRM350 does not have, into a 100-watt Marshall 1959SLP with pedals in front. Nothing read for this profile documents him playing an FRM350 on stage or in a studio. Mr. Big played its final show in February 2025.',
    practice: 'This is our drill, not a documented Gilbert routine. It starts from one thing Ibanez says: a magnet under the pickguard holds a slide so you can switch quickly to slide playing. No source we read says how or when he uses it, so the exercise is about the changeover itself. Set a click to 70 BPM. Play a two-bar fretted phrase of your own on the G and B strings around the 7th fret and end it on a held note. During the last two beats, take the slide from wherever you keep it (the magnet on this guitar, a pocket or a mic stand on any other) and put it on your ring or little finger. On the next downbeat, play the 12th fret of the B string with the slide directly over the fret wire, not behind it, and rest the fingers behind the slide on the strings to damp them. Check that note against the 12th-fret harmonic. Play two bars of slide using frets 12, 10 and 7 only, then park the slide within two beats and return to the fretted phrase. Aim for eight clean round trips, then shorten the changeover to one beat. Record it and listen for three things: the first slide note arriving flat, string noise behind the slide, and the fretted phrase rushing while your hand thinks about the grab.',
    source: 'https://www.ibanez.com/usa/products/detail/frm350_4l_01.html',
  },
  {
    slug: 'fredrik-thordendal', name: 'Fredrik Thordendal', band: 'Meshuggah',
    model: 'Ibanez FTM33', strings: 8, scale: 27,
    pickups: 'Lundgren Model M8P (neck and bridge)',
    bridge: 'FX Edge III-8',
    dateModified: '2026-12-26',
    focus: 'Lead', lesson: 'Let one high note sing while seven strings stay silent',
    notes: 'Ibanez lists the FTM33, Fredrik Thordendal’s signature guitar, in Weathered Black with black hardware: an eight-string on a 686 mm (27-inch) scale with a neck-through seven-piece maple and walnut neck carrying KTS titanium rods, ash body wings and a rosewood fingerboard with 22 jumbo frets and a 400 mm radius. It is the fifth Ibanez in this catalog and the second from Ibanez’s Meshuggah series, after Mårten Hagström’s M80M. The two share a bridge and a pickup model: Ibanez names the FX Edge III-8, which it describes as a “double-locking fixed bridge”, and the passive ceramic Lundgren Model M8P on both, and both factory tunings put the eighth string at F. The differences are the ones a player feels. The FTM33 is 27 inches long where the M80M is 29.4, and it carries two M8P humbuckers, at the neck and the bridge, where our M80M entry lists one at the bridge. A three-way selector gives neck, both or bridge. Each pickup has its own volume knob and there is one tone knob; Ibanez places the selector above the neck pickup and the neck volume near the centre of the guitar. Ibanez says the pickups “offer a powerful, brilliant, and "Djenty" sound that is sustained even when played with low tuning”. The neck is 55 mm wide at the locking nut and 80 mm at the 22nd fret, and 20 mm thick at the first fret and 21.5 mm at the twelfth, with 10.8 mm string spacing at the bridge. The factory tuning, from the eighth string up, is F, A#, D#, G#, C#, F#, A#, D#, on a D’Addario EXL125 set extended with a .054 and a .074: .009 to .074 overall. The shorter scale is why that last gauge matters, because the low F has 27 inches to work with here, not 29.4, and Ibanez ships a .074 for it. Luminescent side dots mark the fingerboard edge and a hardshell case is included. The dated rig below does not include this guitar. Premier Guitar’s 2016 rundown of Meshuggah’s touring rig shows two Ibanez custom-shop guitars as Thordendal’s stage instruments, tuned to the same eight note names Ibanez ships the FTM33 in, running through a Fortin-designed preamp pedal into a Randall Satan head with no speaker cabinet. Nothing read for this profile documents him playing an FTM33 on stage or in a studio.',
    practice: 'This is our drill, not a documented Thordendal routine; no source we read describes how he mutes or practises. It starts from two sourced points: the guitar has eight strings with the lowest at F, and in the 2016 rig below solos and cleaner tones are a separate sound from the heavy rhythm. A lead note on an instrument like this has seven other strings waiting to ring. Set a click to 80 BPM and use moderate gain. Rest the edge of your picking hand across strings 8 to 4 near the bridge. Fret the 12th fret of string 1 with your ring finger and let your index finger lie lightly across the strings behind it. Pick once and hold the note for four beats with a slow, wide vibrato. Move to the 14th fret of string 2 and hold four more beats, shifting your palm so that string 1 is now damped too. Continue to string 3, then work back up. Record two passes, one clean and one with gain. In the distorted take listen for three things: the low F humming under the held note, the string you just left still ringing, and the vibrato pulling a neighbouring string into the sound. On a six- or seven-string, do the same with every unused string damped.',
    source: 'https://www.ibanez.com/usa/products/detail/ftm33_1p_04.html',
  },
];

export function guitarMeta(g) {
  const url = BASE_URL + (g ? '/guitar/' + g.slug : '/guitar');
  const title = g ? `${g.name} Guitar Gear — ${g.model} | MetalForge` : 'Metal Guitarists, Signature Guitars & Pickups | MetalForge';
  const description = g
    ? `Explore ${g.name}’s ${g.model} with ${g.pickups} pickups. ${g.lesson} with an original MetalForge practice drill.`
    : 'Compare metal guitarists’ signature gear from Metallica to Meshuggah. Search by band, pickup or string count and try rhythm and lead guitar drills.';
  const image = g ? BASE_URL + portraitPath(g.slug) : BASE_URL + '/images/forge-guitar.webp';
  if (!g) {
    return { url, title, description, type: 'website', image };
  }
  const bandSlug = BAND_SLUGS[g.slug];
  return {
    url, title, description, type: 'website', image,
    breadcrumbSchema: [
      { name: 'Home', url: BASE_URL },
      { name: 'Guitar', url: `${BASE_URL}/guitar` },
      { name: g.name, url },
    ],
    articleSchema: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          name: `${g.name} Guitar Gear`,
          url,
          about: {
            '@type': 'Person',
            name: g.name,
            jobTitle: 'Guitarist',
            ...(g.formerBand ? {} : { memberOf: { '@type': 'MusicGroup', name: g.band } }),
            url,
          },
        },
      ],
    }),
    ssrLinks: [
      { href: '/guitar', label: 'Metal guitarists and signature guitars' },
      ...(bandSlug ? [{ href: `/bands/${bandSlug}`, label: `${g.band} band page` }] : []),
    ],
    speakableSchema: true,
    speakableCssSelector: ['h1', 'h2', 'p'],
  };
}
