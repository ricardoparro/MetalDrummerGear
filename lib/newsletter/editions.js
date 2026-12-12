export const instruments = ['drums', 'guitar'];

const editions = {
  drums: {
    name: 'Behind the Kit', icon: '🥁', topic: 'metal drumming', path: '/drummers',
    summary: 'Get metal drumming news, standout performances and gear in your inbox every month.',
    explore: 'Explore the drummers and gear behind the music.',
    intro: 'A fresh selection from the metal drumming world: the players, the gear and the stories worth your time. Follow each link to the original reporting.',
  },
  guitar: {
    name: 'Behind the Riff', icon: '🎸', topic: 'metal guitar', path: '/guitar',
    summary: 'A monthly look at metal guitarists, standout riffs and the guitars, amps and pedals behind them.',
    explore: 'Explore metal guitarists and how their rigs changed over the years.',
    intro: 'We’re following the players behind the riffs and the guitars, amps and pedals that shape their sound. Read the original stories below.',
  },
};

// Only old, single-list records may omit the instrument.
export function edition(instrument = 'drums') {
  if (!instruments.includes(instrument)) throw new Error('Unknown newsletter instrument');
  return editions[instrument];
}
