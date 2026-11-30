const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// This server has no data of its own (#11351): it dynamically imports the canonical
// ESM modules that Vercel's /api/* serverless functions actually serve in production,
// so `npm run dev` reflects the same facts production does and can't drift again.
// require() can't load ESM synchronously, hence the cached dynamic import() below.
let dataPromise = null;
function loadData() {
  if (!dataPromise) {
    dataPromise = Promise.all([
      import('../../../api/drummers/index.js'),
      import('../../../api/gear/index.js'),
      import('../../../api/quotes-data.js')
    ]).then(([drummersMod, gearMod, quotesMod]) => ({
      drummers: drummersMod.drummers,
      gearItems: gearMod.gearItems,
      getAllQuotes: quotesMod.getAllQuotes
    }));
  }
  return dataPromise;
}

// Get related gear items (same category or brand)
function getRelatedGear(gear, gearItems) {
  return gearItems
    .filter(g => g.id !== gear.id && (g.category === gear.category || g.brand === gear.brand))
    .slice(0, 4)
    .map(({ id, slug, name, category, brand, image, priceEur }) => ({
      id, slug, name, category, brand, image, priceEur
    }));
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// List all drummers
app.get('/api/drummers', async (req, res) => {
  const { drummers } = await loadData();
  const { genre, search } = req.query;
  let results = drummers;

  if (genre) {
    results = results.filter(d =>
      d.genre.toLowerCase().includes(genre.toLowerCase())
    );
  }

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.band.toLowerCase().includes(q)
    );
  }

  res.json(results.map(({ id, name, band, genre, genres, country, image, quotes }) => ({
    id, name, band, genre, genres, country, image, quotes
  })));
});

// Get drummer details
app.get('/api/drummers/:id', async (req, res) => {
  const { drummers } = await loadData();
  const drummer = drummers.find(d => d.id === parseInt(req.params.id));
  if (!drummer) {
    return res.status(404).json({ error: 'Drummer not found' });
  }
  res.json(drummer);
});

// List all gear items
app.get('/api/gear', async (req, res) => {
  const { gearItems } = await loadData();
  const { category, brand } = req.query;
  let results = gearItems;

  if (category) {
    results = results.filter(g =>
      g.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (brand) {
    results = results.filter(g =>
      g.brand.toLowerCase().includes(brand.toLowerCase())
    );
  }

  res.json(results.map(({ id, slug, name, category, brand, image, priceEur, priceUsd }) => ({
    id, slug, name, category, brand, image, priceEur, priceUsd
  })));
});

// Get gear by slug
app.get('/api/gear/:slug', async (req, res) => {
  const { drummers, gearItems } = await loadData();
  const gear = gearItems.find(g => g.slug === req.params.slug);
  if (!gear) {
    return res.status(404).json({ error: 'Gear not found' });
  }

  // Get the drummers who use this gear
  const usedBy = gear.drummerIds
    .map(id => drummers.find(d => d.id === id))
    .filter(Boolean)
    .map(d => ({ id: d.id, name: d.name, band: d.band, image: d.image }));

  // Get related gear
  const relatedGear = getRelatedGear(gear, gearItems);

  res.json({
    ...gear,
    usedBy,
    relatedGear
  });
});

// Get all drummers with spotlight data
app.get('/api/spotlights', async (req, res) => {
  const { drummers } = await loadData();
  const spotlightDrummers = drummers
    .filter(d => d.spotlight)
    .map(({ id, name, band, genre, genres, country, image, spotlight }) => ({
      id, name, band, genre, genres, country, image, spotlight
    }));
  res.json(spotlightDrummers);
});

// Get current week's spotlight drummer (deterministic based on week number)
app.get('/api/spotlight/current', async (req, res) => {
  const { drummers } = await loadData();
  const spotlightDrummers = drummers.filter(d => d.spotlight);
  if (spotlightDrummers.length === 0) {
    return res.status(404).json({ error: 'No spotlight drummers available' });
  }

  // Get week number of the year for rotation
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const weekNumber = Math.floor((now - startOfYear) / (7 * 24 * 60 * 60 * 1000));

  // Use week number to select a drummer (cycles through available spotlights)
  const index = weekNumber % spotlightDrummers.length;
  const drummer = spotlightDrummers[index];

  res.json({
    id: drummer.id,
    name: drummer.name,
    band: drummer.band,
    genre: drummer.genre,
    genres: drummer.genres,
    country: drummer.country,
    image: drummer.image,
    spotlight: drummer.spotlight,
    weekNumber: weekNumber,
    totalSpotlights: spotlightDrummers.length
  });
});

// Get all quotes from all drummers
app.get('/api/quotes', async (req, res) => {
  const { getAllQuotes } = await loadData();
  const limit = parseInt(req.query.limit) || 100;
  const allQuotes = getAllQuotes();

  res.json({
    quotes: allQuotes.slice(0, limit),
    total: allQuotes.length
  });
});

// Get a random quote
app.get('/api/quotes/random', async (req, res) => {
  const { getAllQuotes } = await loadData();
  const allQuotes = getAllQuotes();

  if (allQuotes.length === 0) {
    return res.status(404).json({ error: 'No quotes available' });
  }

  const randomIndex = Math.floor(Math.random() * allQuotes.length);
  res.json(allQuotes[randomIndex]);
});

// Get unique topics/drummers with quotes
app.get('/api/quotes/topics', async (req, res) => {
  const { getAllQuotes } = await loadData();
  const allQuotes = getAllQuotes();

  const byDrummer = new Map();
  allQuotes.forEach(quote => {
    const d = quote.drummer;
    if (!byDrummer.has(d.id)) {
      byDrummer.set(d.id, { id: d.id, name: d.name, band: d.band, image: d.image, quoteCount: 0 });
    }
    byDrummer.get(d.id).quoteCount += 1;
  });
  const drummersWithQuotes = Array.from(byDrummer.values());

  res.json({
    topics: drummersWithQuotes,
    total: drummersWithQuotes.length
  });
});

app.listen(PORT, () => {
  console.log(`🥁 Metal Drummer Gear API running on http://localhost:${PORT}`);
});
