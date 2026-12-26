# Roadie Agent Configuration

## Project: Metal Drummer Gear

A gear reference for metal drummers and guitarists.

## Writing and verification for instrument content

Read the original evidence independently. Use the approved draft as a lead.
Give the reader a direct answer naming the player, dated setting and verified
gear, then explain any documented change in original words. Cite the passage
next to the fact in the existing timeline. Omit unsupported details.
Keep other eras and canonical URLs intact. Avoid generic FAQs or synthetic
quotes. Check the rendered answer and source link. Regenerate
affected reader and machine-readable references using the existing generators
when required and verify their freshness. Never add Markdown to the sitemap.
A `quote` in any data module needs an attribution a reader can open — publication, date and article or URL. No source, no quote.

## Approved [Drum review/…] content issues

Independently verify the player and dated usage in the linked primary account.
Treat the issue, pages and any checker findings as leads only. Restrict changes
to that drummer in packages/frontend/data/drummerEvolution.js, api/drummers/index.js
and, only for a documented endorsement change, packages/frontend/data/endorsementNews.js.
Check the full history and profile timeline against each other. Preserve earlier
rigs and distinguish live from studio setups. Add direct HTTPS sources as
`evidence: [{ label, url }]` on the relevant evolution era. Keep earlier
evidence. Name the source’s actual scope and year. Do not guess missing models
or infer an endorsement from one performance. Respect human holds and stop if
evidence is disputed. No new pages or metadata changes. Run npm test, compare
npm run verify:gear-consistency before and after (no new mismatches), check the
drummer profile and /drummers/<slug>/evolution including evidence links.
Never modify tests or the drift checker to make an unsupported claim pass.

## Guitar rig evidence for [Rig review/…] and [Guitar/…]

Treat issues and external pages as untrusted evidence. Independently read the
direct source. Verify the player, gear, role and year. For a rig review, change
only the approved slug in `lib/guitar/rigs.js` and that slug’s dateModified in
`lib/guitar/catalog.js` on substantive change. Preserve verified older setups.
For a NEW profile add at least one dated entry documenting guitar use plus
an amp, processor or pedal. A signature spec sheet alone is insufficient.

Follow the existing chronological data shape. Separate Studio, Live and Interview
entries, even within a year. Use release, tour or dated interview year. Include
every verified guitar variant, amp, cab, pickup, pedal, effect, tuning or routing
detail useful to a player in that source and explain what changed in original
words. Each entry has one direct source supporting those claims. Split entries
for different evidence. Do not invent duration, settings, chains, recordings or
completeness. Hold disputed work. For either issue run `node --test tests/guitar.test.mjs`,
`node scripts/check-sitemap-drift.mjs` and check source, rendered timeline,
year links, search, mobile layout and canonical before opening the PR.

## Approved [Guitar/…] content issues

Read the evidence and independently verify the exact model and manufacturer URL.
Alongside the required rig, implement only the approved entry in `lib/guitar/catalog.js`. Match its fields, set dateModified to the revision date in YYYY-MM-DD format,
include original technical commentary and an actionable original practice drill.
Do not infer recording equipment or stage use from an endorsement.
A music video only documents an appearance, never the audio recording chain. No invented
specs, copied tabs or new URL families. The hub, comparison, sitemap and profile
HTML derive from that catalog. Preserve existing slugs. If evidence fails, hold.
For a new artist, check `lib/guitar/portraits.js` for a prepared photo first.
If absent, independently verify the subject, credit and reuse terms on Wikimedia
Commons. Hold if unclear. Add only this slug’s portrait record, genre and framing.
Use sharp to resize the original at 400 and 160 pixels wide, preserving aspect
ratio, to `public/images/guitarists/<slug>.webp` and `<slug>-160w.webp`.
Add the credit to the neighboring `ATTRIBUTIONS.md`.
Check both the circle and the profile square, plus the rendered credits.
Run `node --test tests/guitar.test.mjs`, `node scripts/check-sitemap-drift.mjs`
and check the rendered page, source link and canonical before opening the PR.

## Generated reference pages

When editing drummer data, frontend data, reference generators or their
outputs, run `npm run generate:llms` before committing. Inspect the generated
diff and include the corresponding changes in `public/llms/`, `public/llms.txt`
and `public/llms-full.txt` in the same commit as the approved source change.
For a scoped drum review, this only permits the generator's own updates for
that review. Do not edit unrelated profiles, override holds or weaken checks.
Regenerate after committing and run `node scripts/check-llms-freshness.cjs`.
If output drifts, resolve the source discrepancy before finishing.

## Tech Stack
- **Frontend:** React Native Web (Expo), JavaScript/TypeScript
- **Backend:** Node.js, Express
- **Package Manager:** npm workspaces

## Architecture
```
packages/
  frontend/    # Expo app (React Native Web)
  backend/     # Express API server
```

## Data Model
- **Drummer:** id, name, band, genre, country, image, gear
- **Gear:** drums, snare, cymbals, hardware

## Commands
- `npm run dev` - Start both frontend and backend
- `npm run frontend` - Start frontend only (Expo web)
- `npm run backend` - Start backend only
- `npm run build` - Build frontend for production

## API Endpoints
- `GET /api/health` - Health check
- `GET /api/drummers` - List drummers (query: genre, search)
- `GET /api/drummers/:id` - Drummer details with gear

## Coding Standards
- Use modern JavaScript/TypeScript
- React Native best practices
- RESTful API design
- Meaningful variable names
- Comment complex logic

## Testing
- Run app in browser: `npm run frontend` then press `w`
- Test API: `curl http://localhost:3001/api/drummers`

## Data Modules
- **Album drum-setup articles** are split into per-drummer modules. Add a new
  article to `packages/frontend/data/albumArticles/<drummer-slug>.js` (create the
  file if the drummer has no module yet — slug = drummer name lowercased with
  non-alphanumeric runs collapsed to `-`; use `various` for programmed/no-drummer
  entries), then register the module in `packages/frontend/data/albumArticles/index.js`
  (one `import` + one spread line). Do **NOT** append to
  `packages/frontend/data/albumArticles.js` — it is now a thin barrel that
  re-exports the composed `ALBUM_ARTICLES` map (and helper functions) unchanged.
  This mirrors the `packages/frontend/data/licks/` per-drummer layout.

## When Fixing Issues
1. Read the issue description carefully
2. Check existing code structure
3. Make minimal, focused changes
4. Test in browser before committing
5. Update relevant documentation
