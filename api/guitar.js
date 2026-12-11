import analytics from '../packages/frontend/scripts/ga-loader.cjs';
import { guitarists, guitarMeta } from '../lib/guitar/catalog.js';

const origin = 'https://metalforge.io';
const ga = analytics.buildGaScript();
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const href = artist => '/guitar/' + artist.slug;
const specs = artist => [
  ['Guitar', artist.model], ['Strings', artist.strings], ['Scale', `${artist.scale}″`],
  ['Pickups', artist.pickups], ['Bridge', artist.bridge],
];

function directory() {
  return `<section aria-label="Guitarists">
    <div class="filters" hidden>
      <input type="search" aria-label="Search guitarists, bands or gear" placeholder="Search a guitarist, band or pickup…">
      <select aria-label="Filter by string count"><option value="">All strings</option>
      ${[...new Set(guitarists.map(g => g.strings))].sort((a,b) => a-b).map(n =>
        `<option value="${n}">${n} strings</option>`).join('')}</select>
    </div>
    <p role="status" hidden></p>
    <div class="cards">${guitarists.map(g => `<a class="card" href="${href(g)}" data-strings="${g.strings}">
      <span class="overline">${escape(g.band)}</span>
      <h2>${escape(g.name)} <span aria-hidden="true">↗</span></h2>
      <strong>${escape(g.model)}</strong>
      <p>${g.strings} strings · ${g.scale}″ · ${escape(g.pickups)}</p>
      <div class="tip">${escape(g.focus)} / ${escape(g.lesson)}</div>
    </a>`).join('')}</div>
    </section>
    <section id="compare"><h2>Compare guitars</h2>
    <p>Longer scales increase string tension at the same tuning and gauge. Use the table to find a different feel or compare pickup layouts.</p>
    <div class="scroll" tabindex="0" role="region" aria-label="Signature guitar comparison">
    <table><thead><tr><th scope="col">Artist</th>${specs(guitarists[0]).map(([k]) => `<th scope="col">${k}</th>`).join('')}</tr></thead>
    <tbody>${guitarists.map(g => `<tr><th scope="row"><a href="${href(g)}">${escape(g.name)}</a></th>${specs(g).map(([,v]) => `<td>${escape(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    </div></section>`;
}

function profile(g) {
  const others = guitarists.filter(other => other !== g).sort((a,b) =>
    Number(b.focus === g.focus) - Number(a.focus === g.focus));
  return `<article>
    <section><span class="overline">Signature model</span><h2>${escape(g.model)}</h2>
    <p>${escape(g.notes)}</p>
    <dl>${specs(g).map(([k,v]) => `<div><dt>${k}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>
    <a href="${escape(g.source)}">Manufacturer specifications ↗</a></section>
    <aside><span class="overline">${escape(g.focus)} / Practice drill</span>
      <h2>${escape(g.lesson)}</h2><p>${escape(g.practice)}</p>
      <a href="/bpm">Open the BPM tool →</a></aside>
    </article>
    <section><h2>More guitarists</h2>
      <div class="cards">${others.slice(0,3).map(other => `<a class="card" href="${href(other)}">
        <strong>${escape(other.name)} ↗</strong><p>${escape(other.model)}</p></a>`).join('')}</div>
      <a href="/guitar#compare">Compare all guitars →</a>
    </section>`;
}

export function renderGuitar(g) {
  const { url, title, description, image } = guitarMeta(g);
  const crumbs = [['MetalForge', '/'], ['Guitar', '/guitar']];
  if (g) crumbs.push([g.name, href(g)]);
  const graph = [
    { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, path], i) =>
      ({ '@type': 'ListItem', position: i + 1, name, item: origin + path })) },
    g ? { '@type': 'WebPage', name: title, description, url, citation: g.source,
      about: { '@type': 'Person', name: g.name, jobTitle: 'Guitarist' } }
      : { '@type': 'ItemList', name: title, url, itemListElement: guitarists.map((artist, i) =>
        ({ '@type': 'ListItem', position: i + 1, name: artist.name, url: origin + href(artist) })) },
  ];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(title)}</title><meta name="description" content="${escape(description)}">
    <link rel="canonical" href="${url}"><link rel="stylesheet" href="/guitar.css?v=1">
    <meta property="og:url" content="${url}"><meta property="og:type" content="website">
    <meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}">
    <meta property="og:image" content="${image}">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>
    ${ga}<script src="/guitar.js?v=1" defer></script></head><body>
    <header><nav><a class="logo" href="/">METAL<span>FORGE</span></a>
      <a href="/drummers">Drummers</a><a href="/guitar" aria-current="${g ? 'true':'page'}">Guitar</a>
      <a href="/guitar#compare">Compare</a></nav></header>
    <main>
    <div class="hero"><span class="overline">${g ? `<a href="/guitar">← Guitar</a> / ${escape(g.band)}` : 'MetalForge / Guitar'}</span>
      <h1>${g ? escape(g.name) : 'Metal guitarists'}</h1>
      <p>${g ? escape(g.model) + ' · ' + g.strings + ' strings' : 'Find a signature guitar. Compare its specs. Try a new riff.'}</p>
    </div>
    ${g ? profile(g) : directory()}
    <footer><a href="/">MetalForge</a> / <a href="/drummers">Explore metal drummers →</a></footer>
    </main></body></html>`;
}

export default function handler(req, res) {
  const { slug } = req.query;
  const artist = guitarists.find(g => g.slug === slug);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (!artist && (slug !== undefined || req.query.hub !== '1')) {
    res.setHeader('X-Robots-Tag', 'noindex');
    return res.status(404).send('<h1>Guitarist not found</h1><a href="/guitar">Browse metal guitarists</a>');
  }
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
  return res.status(200).send(renderGuitar(artist));
}
