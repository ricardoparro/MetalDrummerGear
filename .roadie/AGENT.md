# Roadie Agent Configuration

## Project: Metal Drummer Gear

A gear reference for metal drummers and guitarists.

## Approved [Guitar/…] content issues

Read the evidence and independently verify the exact model and manufacturer URL.
Implement only the approved entry in `lib/guitar/catalog.js`. Match its fields, set dateModified to the revision date in YYYY-MM-DD format,
include original technical commentary and an actionable original practice drill.
Do not infer recording equipment or stage use from an endorsement. No invented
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
