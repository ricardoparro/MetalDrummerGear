// Web layout for the comparison tool. The native screen shares routes, events and pairings.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { toSlug } from '../utils/urlHelpers';
import { formatPrice } from '../gearPrices';
import { getAffiliateLinks } from '../affiliateLinks';
import { kitSummary, estimateGap, searchKey } from './gearComparisonModel';
import {
  POPULAR_MATCHUPS, GEAR_CATEGORIES, TOP_20_COMPARISONS,
  getComparisonSlugsFromURL, updateComparisonURL, isGearComparisonToolPage, getShareUrl,
  updateGearComparisonToolMeta, trackComparisonView, trackComparisonGenerate,
  trackComparisonSwitch, trackComparisonShare, trackBuildYourOwnClick,
  trackComparisonAffiliateClick, trackComparisonVote,
} from './gearComparisonShared';
import styles from './gearComparisonStyles';

export * from './gearComparisonShared';

const icons = {
  swap: 'M3 8h18l-5-5M21 16H3l5 5',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  plus: 'M12 5v14M5 12h14',
  change: 'M6 9l6 6 6-6',
  close: 'M6 6l12 12M6 18 18 6',
  shuffle: 'M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3.5m4-5C15 7 16 6 18 6h3m-3-3 3 3-3 3',
  link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
};
function Icon({name}) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;
}

function Portrait({artist}) {
  return <img alt="" className="gc-photo" width="56" height="56" loading="lazy" decoding="async"
    src={artist.image.replace(/\.webp$/, '-100w.webp')} />;
}

function Picker({artists, other, selected, number, onSelect}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const input = useRef(null);
  const term = searchKey(query);
  const results = open ? artists.filter(artist => artist !== other && artist.search.includes(term)) : [];
  const label = `Select drummer ${number}`;
  function show() {
    setQuery('');
    setOpen(true);
    dialog.current.showModal();
    input.current.focus();
  }
  function select(artist) {
    dialog.current.close();
    onSelect(artist.slug);
  }
  return <div>
    <button className="gc-trigger" onClick={show} aria-haspopup="dialog"
      aria-label={selected ? `Change drummer ${number}, ${selected.name}` : label}>
      {selected ? <Portrait artist={selected} /> : <span className="gc-plus"><Icon name="plus" /></span>}
      <span><strong>{selected?.name || label}</strong><small>{selected?.band || 'Search by name or band'}</small></span>
      <Icon name="change" />
    </button>
    <dialog ref={dialog} aria-label={label} onClose={() => setOpen(false)} onClick={e => { if (e.target === e.currentTarget) dialog.current.close(); }}>
      <div className="gc-picker">
        <div className="gc-between"><h2>{label}</h2>
          <button aria-label="Close picker" onClick={() => dialog.current.close()}><Icon name="close" /></button>
        </div>
        <input ref={input} type="search" value={query} aria-label="Search by name or band" placeholder="Search by name or band"
          onChange={event => setQuery(event.target.value)}
          onKeyDown={event => {
            if (event.key === 'Escape') {
              event.preventDefault();
              dialog.current.close();
            }
            if (event.key === 'Enter' && !event.nativeEvent.isComposing && results.length === 1) {
              // Otherwise the same Enter also activates the newly refocused trigger.
              event.preventDefault();
              select(results[0]);
            }
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              dialog.current.querySelector('.gc-options button')?.focus();
            }
          }} />
        <div className="gc-options" key={query} onKeyDown={event => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            (event.key === 'ArrowDown' ? event.target.nextElementSibling : event.target.previousElementSibling || input.current)?.focus();
          }
        }}>
          {open && !results.length && <p role="status">No other drummers found. Try a different name or band.</p>}
          {results.map(artist => <button key={artist.slug} onClick={() => select(artist)} aria-pressed={artist === selected}>
            <Portrait artist={artist} />
            <span><strong>{artist.name}</strong><small>{artist.band}</small></span>
          </button>)}
        </div>
      </div>
    </dialog>
  </div>;
}

function Popular({lookup, first, second, onPair}) {
  const [expanded, setExpanded] = useState(false);
  const pairs = TOP_20_COMPARISONS.filter(({d1, d2}) => lookup.has(d1) && lookup.has(d2) &&
    !(first && second && [first.slug, second.slug].includes(d1) && [first.slug, second.slug].includes(d2)));
  return <section className="gc-popular">
    <div className="gc-between">
      <h2>Popular matchups</h2>
      {pairs.length > 6 && <button className="gc-link" aria-expanded={expanded} aria-controls="gc-pairings"
        onClick={() => setExpanded(!expanded)}>{expanded ? 'Show fewer' : `Show all ${pairs.length}`}</button>}
    </div>
    <div id="gc-pairings">
      {pairs.map(({d1,d2,label,category}, index) => {
        const pair = POPULAR_MATCHUPS.find(p => p.d1 === d1 && p.d2 === d2);
        return <a key={label} href={`/tools/compare/${d1}-vs-${d2}`} aria-label={label} hidden={!expanded && index >= 6}
          onClick={event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
            event.preventDefault();
            onPair(d1,d2,'quick-pick');
          }}>
          <span className="gc-twins"><Portrait artist={lookup.get(d1)} /><Portrait artist={lookup.get(d2)} /></span>
          <span><strong>{lookup.get(d1).name} <span>vs</span> {lookup.get(d2).name}</strong>
            <small>{pair?.label || category}</small></span>
          <Icon name="arrow" />
        </a>;
      })}
    </div>
  </section>;
}

// Ignore a late response from a previous pairing. Changing one side preserves the other.
function useGear(artist) {
  const [request, setRequest] = useState(0);
  const [result, setResult] = useState(null);
  const id = artist?.id;
  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch('/api/drummers/' + id, {signal: controller.signal});
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (data.id !== id || !data.gear) throw new Error();
        if (!controller.signal.aborted) setResult({id, kit:kitSummary(data.gear, GEAR_CATEGORIES)});
      } catch {
        if (!controller.signal.aborted) setResult({id, failed:true});
      }
    }
    load();
    return () => controller.abort();
  }, [id, request]);
  return {
    ...(result?.id === id && result),
    retry: () => { setResult(null); setRequest(i => i + 1); },
  };
}

function Equipment({artist, kit, category}) {
  const {key} = category;
  const brand = kit.makers[key];
  const value = kit.listed[key];
  const product = value?.split(/[,(]/)[0].trim();
  return <div>
    {value || <span className="gc-muted">Not documented</span>}
    {brand && <small><a target="_blank" rel="noopener noreferrer sponsored"
      href={getAffiliateLinks(product, key).thomann}
      onClick={() => trackComparisonAffiliateClick(brand,key,artist.slug)}>Shop {brand} ↗</a></small>}
  </div>;
}

function Breakdown({first, second, a, b}) {
  const gap = estimateGap(a,b);
  const shared = a.brands.filter(brand => b.brands.includes(brand));
  return <section className="gc-breakdown">
    <div className="gc-columns">
      {[first,second].map((artist, i) => {
        const kit = i ? b : a;
        return <div key={artist.slug}>
          <a href={'/drummer/' + artist.slug}>{artist.name} ↗</a>
          <small>{artist.genre}</small>
          <strong>{kit.totalEur ? formatPrice(kit.totalEur) : '—'}</strong>
          <small>{kit.priced.length} categories priced · {kit.brands.length} brands</small>
        </div>;
      })}
    </div>
    <p>{gap != null && <strong>{gap ? `${formatPrice(gap)} difference. ` : 'Equal estimates. '}</strong>}
      Estimates use typical prices in euros for the listed gear, excluding heads. {gap === null && 'The estimates cover different items. '}
      {shared.length > 0 && `Both setups feature ${shared.join(', ')}.`}</p>
    <h2>Gear breakdown</h2>
    <div className="gc-columns gc-labels"><strong>{first.name}</strong><strong>{second.name}</strong></div>
    {GEAR_CATEGORIES.map(category => {
      const brand = a.makers[category.key];
      return <details key={category.key} open>
        <summary>{category.label}
          {brand && brand === b.makers[category.key] && <small>Both use {brand}</small>}<Icon name="change" />
        </summary>
        <div className="gc-columns">
          <Equipment artist={first} kit={a} category={category} />
          <Equipment artist={second} kit={b} category={category} />
        </div>
      </details>;
    })}
    <small>Shop links may earn MetalForge a commission.</small>
  </section>;
}

function readLocal(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function PersonalPicks({first, second}) {
  const d1 = first.slug, d2 = second.slug;
  const pair = `${d1}_vs_${d2}`, reverse = `${d2}_vs_${d1}`;
  const [voted, setVoted] = useState(() => readLocal('vote_' + pair) || readLocal('vote_' + reverse));
  const [notes, setNotes] = useState(() => {
    try {
      return [pair,reverse].flatMap(key => JSON.parse(readLocal('comments_' + key) || '[]'))
        .filter(note => typeof note?.text === 'string');
    } catch { return []; }
  });
  const [error,setError] = useState('');
  function vote(artist) {
    try { localStorage.setItem('vote_' + pair,artist.slug); } catch { setError('Storage unavailable. This vote is temporary.'); }
    setVoted(artist.slug);
    trackComparisonVote(artist.slug,d1,d2);
  }
  function save(event) {
    event.preventDefault();
    const text = event.target.elements.note.value.trim();
    if (!text) return;
    const note = {text,id:Date.now(),timestamp:new Date().toISOString()};
    try {
      const current = JSON.parse(readLocal('comments_' + pair) || '[]');
      localStorage.setItem('comments_' + pair,JSON.stringify([...current,note]));
    } catch { setError('Your note could not be saved in this browser.'); return; }
    setNotes([...notes,note]);
    event.target.reset();
    window.gtag?.('event','comparison_comment',{drummer1:d1,drummer2:d2});
  }
  return <section className="gc-extra">
    <h2>Which kit would you play?</h2>
    <div className="gc-actions">
      {[first,second].map(artist => <button key={artist.slug} onClick={() => vote(artist)}
        disabled={!!voted} aria-pressed={artist.slug === voted}>
        {artist.slug === voted && '✓ '}{artist.name}
      </button>)}
    </div>
    <details>
      <summary>My notes ({notes.length})</summary>
      <small>Saved on this device only.</small>
      {notes.map(note => <p key={note.id}>{note.text}</p>)}
      <form className="gc-actions" onSubmit={save}>
        <input aria-label="Note" name="note" required maxLength={500} placeholder="What stands out?" />
        <button>Save note</button>
      </form>
    </details>
    {error && <p role="alert">{error}</p>}
    <h2>Build your own kit</h2>
    <div className="gc-actions">
      <a href="/guides/beginner-metal-drummer-setup" onClick={() => trackBuildYourOwnClick('beginner-guide',d1,d2)}>Beginner guide →</a>
      <a href="/kit-builder" onClick={() => trackBuildYourOwnClick('kit-builder',d1,d2)}>Kit builder →</a>
    </div>
  </section>;
}

function Share({first,second}) {
  const [status,setStatus] = useState('');
  const d1 = first.slug, d2 = second.slug;
  const url = getShareUrl(d1,d2);
  const title = `${first.name} vs ${second.name} — compare drum kits on MetalForge`;
  const social = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(title+' '+url)}`,
  };
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus('copied');
      trackComparisonShare('copy',d1,d2);
    } catch { setStatus('manual'); }
  }
  return <div className="gc-actions gc-share">
    <button className="gc-link" onClick={copy}><Icon name="link" />{status === 'copied' ? 'Link copied' : 'Copy link'}</button>
    {status === 'manual' && <input readOnly aria-label="Comparison link" value={url} onFocus={e => e.target.select()} />}
    {Object.entries(social).map(([platform,href]) => <a key={platform} href={href} target="_blank" rel="noopener noreferrer"
      onClick={() => trackComparisonShare(platform,d1,d2)}>{{twitter:'X',facebook:'Facebook',whatsapp:'WhatsApp'}[platform]}</a>)}
  </div>;
}

export default function GearComparisonToolPage({theme, drummers = []}) {
  const page = useRef(null);
  const [selection,setSelection] = useState(getComparisonSlugsFromURL);
  const artists = useMemo(() => drummers.map(d => ({
    ...d,slug:toSlug(d.name),search:searchKey(d.name+' '+d.band),
  })).sort((a,b) => a.name.localeCompare(b.name,'en')), [drummers]);
  const lookup = useMemo(() => new Map(artists.map(d => [d.slug,d])), [artists]);
  const first = lookup.get(selection.d1);
  const second = selection.d1 !== selection.d2 ? lookup.get(selection.d2) : null;
  const invalid = Boolean((selection.d1 && !first) || (selection.d2 && !second));
  const paired = Boolean(first && second);
  const a = useGear(first);
  const b = useGear(second);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (artists.length) return;
    const timeout = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(timeout);
  }, [artists.length]);

  useEffect(() => {
    function restore() {
      if (isGearComparisonToolPage()) setSelection(getComparisonSlugsFromURL());
    }
    window.addEventListener('popstate',restore);
    return () => {
      window.removeEventListener('popstate',restore);
      document.head.querySelector('script[data-schema="gear-comparison-tool"]')?.remove();
    };
  }, []);
  useEffect(() => {
    updateGearComparisonToolMeta(first,second);
    if (first && second) {
      // Normalize query links without pushing another copy of this history entry.
      updateComparisonURL(first.slug,second.slug,false);
      trackComparisonView(first.slug,second.slug);
    }
  }, [first,second]);

  function select(d1,d2,source) {
    if (source === 'swap') trackComparisonSwitch();
    else if (d1 && d2) trackComparisonGenerate(d1,d2,source);
    updateComparisonURL(d1,d2);
    setSelection({d1,d2});
    page.current.scrollTop = 0;
  }
  function random() {
    const pool = artists.filter(artist => artist !== first && artist !== second);
    const choose = list => list[Math.floor(Math.random() * list.length)].slug;
    const d1 = choose(pool.length ? pool : artists);
    select(d1,choose(artists.filter(artist => artist.slug !== d1)),'random');
  }
  return <main className="gc-page" ref={page} style={{
    '--ink':theme.text,'--muted':theme.secondaryText,'--page':theme.background,
    '--surface':theme.card,'--line':theme.border,'--hover':theme.borderHover,
    '--link':theme.artistLink,'--gold':theme.artistGenre,
  }}>
    <style>{styles}</style>
    <div className="gc-content">
      <a href="/tools" className="gc-back">← Back to tools</a>
      <div className="gc-between gc-title">
        <h1>Compare drum kits</h1>
        <button className="gc-random" onClick={random} disabled={artists.length < 2}><Icon name="shuffle" />Random matchup</button>
      </div>
      <p>Select two drummers to compare their gear, brands and estimated kit prices.</p>
      {!artists.length ? <p role="status">{slow ? <>Drummers unavailable. <button onClick={() => window.location.reload()}>Retry</button></> : 'Loading drummers…'}</p> :
        <>
          <div className="gc-selectors">
            <Picker number={1} artists={artists} selected={first} other={second} onSelect={slug => select(slug,second?.slug,'dropdown')} />
            <button aria-label="Switch drummers" onClick={() => select(second?.slug, first?.slug,'swap')} disabled={!first && !second}><Icon name="swap" /></button>
            <Picker number={2} artists={artists} selected={second} other={first} onSelect={slug => select(first?.slug,slug,'dropdown')} />
          </div>
          {invalid && <p role="status">This pairing isn’t available. Choose two different drummers.</p>}
          {(first || second || invalid) && <div className="gc-between gc-controls">
            <button className="gc-link" onClick={() => select(null,null,'clear')}>Clear selection</button>
            {paired && <Share key={first.slug+second.slug} first={first} second={second} />}
          </div>}
          {paired && (a.failed || b.failed
            ? <p role="alert">Couldn’t load the gear for {(a.failed ? first : second).name}. <button onClick={() => { if(a.failed) a.retry(); if(b.failed) b.retry(); }}>Retry</button></p>
            : a.kit && b.kit ? <>
              <Breakdown key={first.slug+second.slug} first={first} second={second} a={a.kit} b={b.kit} />
              <PersonalPicks key={first.slug+second.slug} first={first} second={second} />
            </> : <p role="status">Loading gear…</p>)}
          <Popular lookup={lookup} first={first} second={second} onPair={select} />
        </>}
      <div className="gc-about">
        <h2>About the gear comparison tool</h2>
        <p>Compare metal drummers’ kits side by side, from shells and snares to cymbals, hardware, sticks and heads. Each setup reflects a documented selection of gear. Artists may switch equipment between tours and recordings.</p>
        <p><a href="/compare">Compare drum brands and models →</a></p>
        <a href="/drummers">Browse all drummers →</a>
      </div>
    </div>
  </main>;
}
