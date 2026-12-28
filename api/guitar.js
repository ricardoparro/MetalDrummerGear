import { edition } from '../lib/newsletter/editions.js';
import { rigs } from '../lib/guitar/rigs.js';
import { portraits, portraitPath } from '../lib/guitar/portraits.js';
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

const artists = [...guitarists].sort((a, b) => a.name.localeCompare(b.name, 'en'));

function portrait(g, large = false) {
  const { x, y, zoom } = portraits[g.slug];
  const size = large ? 120 : 60;
  return `<span class="portrait" style="--x:-${x}%;--y:-${y}%;--zoom:${zoom * 100}%">
    <img src="${portraitPath(g.slug, !large)}" alt="${escape(g.name)} performing live"
      width="${size}" height="${size}" ${large ? 'fetchpriority="high"' : 'decoding="async"'}>
  </span>`;
}

function card(g, searchable = false) {
  // Index only the dated equipment spans within the existing keywords.
  // Titles, years and signature specs still match but carry no gear label.
  const history = [];
  const spans = [];
  let offset = 0;
  function add(value, label) {
    const text = String(value ?? '');
    history.push(text);
    if (searchable && label && text) spans.push([offset, offset + text.length, label]);
    offset += text.length + 1;
  }
  for (const { year, title, context, gear } of rigs[g.slug]) {
    add(year);
    add(title);
    const dated = Number.isInteger(year) && year >= 1900 && year < 2100
      && ['Studio', 'Live', 'Interview'].includes(context);
    for (const [group, value] of Object.entries(gear)) {
      add(value, dated && group ? `${year} · ${context} · ${group}` : null);
    }
  }
  const keywords = [...history, g.model, g.pickups, g.focus, g.lesson, g.strings + ' strings', g.scale + '″'].join(' ');
  const index = searchable ? ` data-rig-spans="${escape(JSON.stringify(spans))}"` : '';
  return `<a class="card" href="${href(g)}" data-strings="${g.strings}" data-keywords="${escape(keywords)}"${index}>
    ${portrait(g)}
    <div><h2>${escape(g.name)}</h2>
      <span class="band">${escape(g.band)}</span>
      <em>${escape(portraits[g.slug].genre)}</em>
    </div>
  </a>`;
}

function credits(shown) {
  return `<details id="photos"><summary>Photo credits</summary>
    <p>Concert photos from Wikimedia Commons. Images are resized for the web and framed to fit. Each photo retains its original license.</p>
    <ul>${shown.map(g => {
      const { source, credit, license } = portraits[g.slug];
      const terms = license ? `<a href="https://creativecommons.org/licenses/${license}/">CC ${license.replace('/', ' ').toUpperCase()}</a>`
        : `<a href="${escape(source)}#Licensing">Attribution required</a>`;
      return `<li><a href="${escape(source)}">${escape(g.name)}</a> · © ${escape(credit)} · ${terms}</li>`;
    }).join('')}</ul></details>`;
}

function directory() {
  const genres = [...new Set(artists.flatMap(g => portraits[g.slug].genre.split(' / ')))].sort();
  const strings = [...new Set(artists.map(g => g.strings))].sort((a,b) => a-b);
  return `<section aria-label="Guitarists">
    <a class="back" href="/">← Back to Home</a>
    <h1><span aria-hidden="true">🎸</span> All Guitarists</h1>
    <p>Browse ${artists.length} metal guitarists. Filter by genre or strings, or search for a player, band, guitar, amp or pedal.</p>
    <div class="filters" hidden>
      <label class="search"><span aria-hidden="true">🔍</span><input id="search" type="search" aria-label="Search guitarists, bands or gear" placeholder="Search guitarists, bands, gear…"></label>
      <button id="toggle-filters" aria-controls="controls" aria-expanded="false">Show Filters</button>
      <div class="controls" id="controls">
        <label>Sort <select id="sort"><option value="az">A–Z (Name)</option><option value="za">Z–A (Name)</option><option value="band">Band</option></select></label>
        <label>Signature strings <select id="strings" aria-label="Filter by string count"><option value="">All</option>${strings.map(n => `<option value="${n}">${n} strings</option>`).join('')}</select></label>
        <div class="chips" role="group" aria-label="Genre"><span>Genre</span>
          ${genres.map(genre => `<button type="button" aria-pressed="false">${escape(genre)}</button>`).join('')}
        </div>
      </div>
    </div>
    <div class="count"><span role="status">Showing ${artists.length} guitarists</span>
      <button id="clear" hidden>Clear filters</button><a href="#compare">Compare guitars ↓</a></div>
    <div class="cards">${artists.map(g => card(g, true)).join('')}</div>
    </section>
    <section class="panel" id="compare"><h2>Compare guitars</h2>
    <p>Longer scales increase string tension at the same tuning and gauge. Compare signature models and pickup layouts side by side.</p>
    <div class="scroll" tabindex="0" role="region" aria-label="Signature guitar comparison">
    <table><thead><tr><th scope="col">Artist</th>${specs(artists[0]).map(([k]) => `<th scope="col">${k}</th>`).join('')}</tr></thead>
    <tbody>${artists.map(g => `<tr><th scope="row"><a href="${href(g)}">${escape(g.name)}</a></th>${specs(g).map(([,v]) => `<td>${escape(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    </div></section>${credits(artists)}`;
}

function rigHistory(g) {
  const entries = rigs[g.slug];
  const years = [...new Set(entries.map(r => r.year))];
  return `<section class="history" aria-labelledby="rigs">
    <h2 id="rigs">Rig history</h2>
    <p>Selected setups by release, tour or interview year. Each source covers the gear listed for that moment.</p>
    <div class="years">${years.map(y => `<a href="#rig-${y}">${y}</a>`).join('')}</div>
    <ol>${entries.map((r, i) => `<li${r.year !== entries[i-1]?.year ? ` id="rig-${r.year}"` : ''}>
      <div class="era"><time>${r.year}</time> · ${escape(r.context)}</div>
      <h3>${escape(r.title)}</h3>
      <p>${escape(r.note)}</p>
      <dl>${Object.entries(r.gear).map(([label, gear]) =>
        `<div><dt>${escape(label)}</dt><dd>${escape(gear)}</dd></div>`).join('')}</dl>
      <a class="source" href="${escape(r.url)}">${escape(r.ref)} ↗</a>
    </li>`).join('')}</ol>
  </section>`;
}

function profile(g, ssrLinks) {
  const others = artists.filter(other => other !== g).sort((a,b) =>
    Number(b.focus === g.focus) - Number(a.focus === g.focus)).slice(0,3);
  const bandLink = ssrLinks?.find(l => l.href.startsWith('/bands/'));
  return `<article>
    <a class="back" href="/guitar">← Back to List</a>
    <div class="identity">
      ${portrait(g, true)}
      <div><h1>${escape(g.name)}</h1>
        <div class="band">${escape(g.band)}</div>
        <em>${escape(portraits[g.slug].genre)}</em>
        <a class="model" href="#signature">${escape(g.model)} specs ↓</a>
        ${bandLink ? `<a class="model" href="${bandLink.href}">${escape(bandLink.label)} →</a>` : ''}
      </div>
    </div>
    <div class="profile-grid">
    ${rigHistory(g)}
    <div class="reference">
    <section class="panel" id="signature"><h2>Signature guitar</h2>
      <dl>${specs(g).map(([k,v]) => `<div><dt>${k}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>
      <p>${escape(g.notes)}</p>
      <a href="${escape(g.source)}">Manufacturer specifications ↗</a></section>

    <section class="panel"><h2>${escape(g.focus)} practice</h2>
      <h3>${escape(g.lesson)}</h3><p>${escape(g.practice)}</p>
      <a href="/bpm">Open the BPM tool →</a></section>
    </div></div>
    </article>
    <section><h2>More guitarists</h2><div class="cards">${others.map(other => card(other)).join('')}</div>
      <a href="/guitar#compare">Compare all guitars →</a>
    </section>${credits([g, ...others])}`;
}

function newsletter(profile) {
  const list = edition('guitar');
  return `<section class="panel signup" id="newsletter" aria-labelledby="newsletter-title">
    <div><h2 id="newsletter-title">${list.name}</h2><p>${list.summary}</p></div>
    <div>
      <form method="post" hidden data-source="${profile ? 'guitar_profile' : 'guitar_directory'}">
        <div class="signup-fields">
          <input type="email" placeholder="Enter your email" aria-label="Email address for newsletter signup" autocomplete="email" required maxlength="254">
          <button type="submit" aria-label="Subscribe to newsletter">Subscribe</button>
        </div>
        <label><input type="checkbox" required>
          <span>I agree to receive ${list.name}, the monthly ${list.topic} newsletter. Unsubscribe anytime. <a href="/privacy">Privacy Policy</a>.</span>
        </label>
      </form>
      <div class="signup-result" aria-live="polite"></div>
      <noscript>Enable JavaScript to subscribe.</noscript>
    </div>
  </section>`;
}

export function renderGuitar(g) {
  const { url, title, description, image, breadcrumbSchema, ssrLinks, speakableSchema, speakableCssSelector } = guitarMeta(g);
  const crumbs = breadcrumbSchema || [{ name: 'MetalForge', url: origin + '/' }, { name: 'Guitar', url: origin + '/guitar' }];
  const graph = [
    { '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) =>
      ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })) },
    g ? { '@type': 'ProfilePage', name: title, description, url, dateModified: g.dateModified,
      citation: [...new Set([g.source, ...rigs[g.slug].map(r => r.url)])],
      about: { '@type': 'Person', name: g.name, jobTitle: 'Guitarist', ...(g.formerBand ? {} : { memberOf: { '@type': 'MusicGroup', name: g.band } }), url, image: origin + portraitPath(g.slug) } }
      : { '@type': 'ItemList', name: title, url, itemListElement: artists.map((artist, i) =>
        ({ '@type': 'ListItem', position: i + 1, name: artist.name, url: origin + href(artist) })) },
  ];
  const speakable = speakableSchema ? `
    <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'SpeakableSpecification',cssSelector:speakableCssSelector}).replaceAll('<','\\u003c')}</script>` : '';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(title)}</title><meta name="description" content="${escape(description)}">
    <link rel="canonical" href="${url}"><link rel="stylesheet" href="/guitar.css?v=5">
    <meta property="og:url" content="${url}"><meta property="og:type" content="website">
    <meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}">
    <meta property="og:image" content="${image}">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>${speakable}
    ${ga}<script src="/guitar.js?v=4"></script></head><body>
    <header><nav aria-label="Primary navigation">
      <a class="logo" href="/" aria-label="MetalForge home">METAL<span>FORGE</span></a>
      <a class="find" href="${g ? '/guitar' : ''}#search" aria-label="Find a guitarist">🔍 <span>Search guitarists…</span></a>
      <button id="menu" aria-expanded="false" aria-controls="links" aria-label="Toggle navigation" hidden>☰</button>
      <div id="links"><a href="/drummers">Drummers</a><a href="/guitar" aria-current="${g ? 'true':'page'}">Guitar</a>
        <a href="/gear">Gear</a><a href="/tools">Tools</a><a href="/guitar#compare">Compare</a></div>
      <button id="theme" hidden></button>
    </nav></header>
    <main>
    ${g ? profile(g, ssrLinks) : directory()}
    ${newsletter(g)}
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
