# MetalForge

Our goal is to make MetalForge the most reliable historical gear database for
metal musicians. A drummer or guitarist should be able to look up a record
or tour, see what the musician played, and check the evidence.

## Editorial standard

- Tie each setup to a player, date and context. Distinguish studio sessions,
  concerts and interviews. A sponsorship alone cannot establish what was used.
- Link the original source and identify the passage or timestamp that supports
  the claim. Mark uncertain details as unknown and preserve conflicting
  accounts when the evidence cannot resolve them.
- Correct unsupported claims first. Preserve earlier setups when adding a
  later one. Explain what changed and, when documented, how it affected the sound.

## Tech Stack

- **Frontend:** React Native Web (Expo)
- **Backend:** Node.js + Express
- **Structure:** npm workspaces monorepo

## Features

- Browse metal drummers and guitarists
- Explore dated kits, cymbals, guitars, amplifiers and effects
- Search by band, genre, or drummer name
- Dark mode support

## Quick Start

```bash
# Install dependencies
npm install

# Run both frontend and backend
npm run dev

# Or run separately
npm run frontend  # Then press 'w' for web
npm run backend
```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/drummers` - List all drummers
- `GET /api/drummers/:id` - Get drummer details with gear

## Featured Drummers

- **Lars Ulrich** (Metallica)
- **Joey Jordison** (Slipknot)
- **Gene Hoglan** (Death, Testament)
- **Dave Lombardo** (Slayer)
- **Tomas Haake** (Meshuggah)
- **George Kollias** (Nile)

## Roadie Integration

This project uses Roadie for autonomous issue fixing:

1. Create a GitHub issue with the `ai-fix` label
2. Roadie will pick it up and create a fix
3. A PR will be created automatically

## Project Structure

```
packages/
  frontend/     # Expo app (React Native Web)
  backend/      # Express API server
.roadie/        # Roadie agent configuration
```

## Monthly newsletters

**Behind the Kit** covers metal drumming and **Behind the Riff** covers guitar.
The homepage lets readers choose an edition. Each signup saves separate consent
in Supabase before notifying Telegram. The two editions have independent drafts,
recipient lists, review links and unsubscribe links. Signed Resend events track
delivery and suppress bounced or complaining addresses across both lists.

Only explicit approval of a saved edition can queue mail. See
[setup, operation and recovery](docs/newsletter.md)
and the [initial project audit](docs/audits/2026-11-27-project-newsletter-audit.md).

```bash
node --test tests/newsletter-*.test.mjs
npm run build
# Requires Playwright Chromium, or PLAYWRIGHT_CHANNEL=chrome.
node scripts/verify-newsletter-flow.mjs
node scripts/verify-newsletter-review.mjs
```

## Documentation

- [Automation loops — system map](docs/loops.md) - Canonical index of every autonomous loop (production pipeline, L1/L2/L3 verifiers, monitoring, CI gates)
- [Loop Watchdog](docs/watchdog.md) - Scheduled liveness check that alerts via Telegram (+ an `ops` umbrella issue) when a loop fails, goes stale, or Roadie stalls with 0 PRs
- [Vercel Spend Management](docs/vercel-spend-management.md) - Cost controls and usage alerts setup
- [Broken-image check](docs/broken-image-check.md) - Weekly crawler + umbrella issue model
- [LLM citation check (L2)](docs/llm-citation-check.md) - Weekly auto-test for the "AI citations / week" sub-KPI
- [GSC watch loop (L1)](docs/gsc-watch-loop.md) - Weekly Google organic verifier for the SEO Agent / Roadie pipeline
- [Indexation health loop (L3)](docs/indexation-loop.md) - Weekly check on how many sitemap URLs Google actually indexes
- [Structured-data validation loop](docs/structured-data-loop.md) - Weekly JSON-LD validator that asserts Google-required fields per `@type` (no API key)
- [Prune Proposals](docs/prune-proposals.md) - Daily backstop that bounds the `seo-proposal` idea bank (auto-closes stale/over-cap proposals) so open issues stop accumulating

---
*Built for metalheads, by metalheads* 🤘
