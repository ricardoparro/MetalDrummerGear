// The same curated edit supplies React, crawler links and the homepage ItemList.
// Keep full directories and their search metadata independent of these picks.
const groups = [
  {
    heading: 'Featured drummers', directory: '/drummers', label: 'All drummers',
    artists: [
      { name: 'Lars Ulrich', band: 'Metallica', href: '/drummer/lars-ulrich' },
      { name: 'Joey Jordison', band: 'Slipknot', href: '/drummer/joey-jordison' },
      { name: 'Dave Lombardo', band: 'Slayer', href: '/drummer/dave-lombardo' },
    ],
  },
  {
    heading: 'Featured guitarists', directory: '/guitar', label: 'All guitarists',
    artists: [
      { name: 'James Hetfield', band: 'Metallica', href: '/guitar/james-hetfield' },
      { name: 'Alexi Laiho', band: 'Children of Bodom', href: '/guitar/alexi-laiho' },
      { name: 'Stephen Carpenter', band: 'Deftones', href: '/guitar/stephen-carpenter' },
    ],
  },
];

// Preserve the gear and brand links previously distributed through the homepage.
const directories = [
  ['Drum gear', [
    ['Drum kits', '/gear/drums'], ['Cymbals', '/cymbals'], ['Snare drums', '/snares'],
    ['Bass drum pedals', '/pedals'], ['Drumsticks', '/drumsticks'], ['Hardware', '/gear/hardware'],
  ]],
  ['Brands', ['Tama', 'Pearl', 'DW', 'Sonor', 'Zildjian', 'Paiste', 'Meinl', 'Sabian', 'Ludwig']
    .map(brand => [brand, '/brands/' + brand.toLowerCase()])],
];

const artists = groups.flatMap(group => group.artists);
const itemList = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Featured metal drummers and guitarists',
  numberOfItems: artists.length,
  itemListElement: artists.map(({ name, href }, i) => ({
    '@type': 'ListItem', position: i + 1, name, url: 'https://metalforge.io' + href,
  })),
};

module.exports = { groups, artists, directories, itemList };
