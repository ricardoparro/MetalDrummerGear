// The visible hub, client ItemList and crawler links use the same destinations.
const groups = [
  ['Gear & setups', [
    ['gear-compare', 'Gear Comparison Tool', '/tools/compare', 'Compare two drummers’ kits, cymbals and hardware side by side.'],
    ['guitar-compare', 'Compare guitars', '/guitar#compare', 'Compare scale lengths, pickups and bridges on signature guitars.'],
    ['gear-search', 'Gear Search', '/tools/gear-search', 'Find drum gear by brand, category or price and see who plays it.'],
    ['setup-builder', 'Dream Setup Builder', '/tools/setup-builder', 'Get a starting kit based on your budget and style.'],
    ['kit-builder', 'Drum Kit Builder', '/kit-builder', 'Choose each part of your kit and track the estimated cost.'],
    ['bpm', 'BPM Tap Calculator', '/bpm', 'Tap along with a riff to measure its tempo and find songs at a similar speed.'],
  ]],
  ['Quizzes & more', [
    ['quiz', 'Which Drummer Are You?', '/quiz', 'Match your playing style to a metal drummer in eight questions.'],
    ['kit-quiz', 'Guess the Drummer by Kit', '/kit-quiz', 'Identify the player from the gear in their setup.'],
    ['photo-quiz', 'Drummer Photo Quiz', '/guess-the-kit', 'See how many drummers you can recognize from portraits and kit photos.'],
    ['tier-list', 'Tier List Builder', '/tools/tier-list', 'Rank your favorite players and share the results.'],
    ['timeline', 'Evolution Timeline', '/history', 'Search the albums, players and innovations that shaped metal drumming.'],
    ['name-generator', 'Stage Name Generator', '/tools/metal-drummer-name-generator', 'Turn your name into a metal alias or let the generator choose one.'],
  ]],
].map(([heading, items]) => ({
  heading, items: items.map(([id, title, route, description]) => ({ id, title, route, description })),
}));

module.exports = { groups, tools: groups.flatMap(group => group.items) };
