import React from 'react';
import { groups, directories } from '../home-links.cjs';
import { portraits, portraitPath } from '../../../lib/guitar/portraits';

// Scoped to the web landing page. Match the width and breakpoints of the two entrances.
const style = `
.mf-landing {
  height:100%; overflow-y:auto; font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;
  color:var(--ink); background:var(--page);
}
.mf-landing a:focus-visible, .mf-landing summary:focus-visible {outline:2px solid var(--ink); outline-offset:3px}
.mf-content {box-sizing:border-box; max-width:1220px; margin:auto; padding:0 24px}
.mf-picks {display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:20px; margin:22px 0 36px}
.mf-picks section {min-width:0}
.mf-picks header {display:flex; align-items:center; justify-content:space-between; margin:0 0 10px; gap:8px}
.mf-picks h2 {margin:0; font:italic 800 clamp(24px,2.4vw,32px)/1.15 Forge,Impact,sans-serif; text-transform:uppercase}
.mf-picks header a {font-size:14px; font-weight:550; color:var(--tone); text-decoration:none; white-space:nowrap; padding:8px 0}
.mf-picks header a:hover, .mf-foot a:hover, .mf-foot summary:hover {text-decoration:underline}
.mf-artist {display:flex; align-items:center; gap:14px; border-top:1px solid var(--line); padding:14px 6px 14px 0; color:inherit; text-decoration:none}
.mf-artist:last-child {border-bottom:1px solid var(--line)}
.mf-artist strong {display:block; font-size:17px; line-height:1.3}
.mf-artist small {display:block; font-size:14px; color:var(--muted)}
.mf-artist svg {margin-left:auto; color:var(--muted)}
.mf-artist:hover strong, .mf-artist:hover svg {color:var(--tone)}
.mf-portrait {flex:none; width:54px; height:54px; border-radius:50%; overflow:hidden; position:relative; background:var(--line)}
.mf-portrait img {width:100%; height:100%; object-fit:cover}
.mf-portrait .mf-guitarist {height:auto; position:absolute; top:50%; left:50%}
.mf-foot {margin:28px 0 0; padding:22px 0 30px; border-top:1px solid var(--line); display:flex; align-items:baseline; gap:16px; flex-wrap:wrap; color:var(--muted); font-size:14px}
.mf-foot strong {margin-right:auto; font-size:17px; letter-spacing:-.7px; color:var(--ink); font-style:italic; font-weight:900}
.mf-foot strong span {color:#ef403a}
.mf-foot a {color:inherit; text-decoration:none}
.mf-foot summary {cursor:pointer}
.mf-foot details[open] {flex-basis:100%}
.mf-foot nav {display:flex; gap:10px 20px; flex-wrap:wrap; margin-top:12px}
.mf-editions {display:flex; align-self:flex-start; margin-bottom:12px; background:var(--page); border:1px solid var(--line); padding:3px; border-radius:10px}
.mf-editions button {line-height:1.3; font-family:inherit; font-size:14px; font-weight:600; border:0; border-radius:7px; background:none; color:var(--muted); cursor:pointer; padding:9px 22px}
.mf-editions button[aria-pressed=true] {background:var(--ink); color:var(--page)}
.mf-landing button:focus-visible {outline:2px solid var(--ink); outline-offset:3px}
.mf-landing .newsletter-input:focus {border-color:var(--ink)!important}
@media(max-width:720px){
  .mf-content {padding:0 14px}
  .mf-picks {grid-template-columns:1fr; gap:26px; margin:24px 0 28px}
  .mf-picks h2 {font-size:clamp(21px,6.6vw,27px)}
  .mf-picks header {margin-bottom:6px}
  .mf-picks header a {font-size:13px}
  .mf-portrait {width:48px; height:48px}
  .mf-artist {padding:12px 4px 12px 0}
  .mf-foot {gap:14px 20px}
  .mf-foot strong {flex-basis:100%}
}
`;

function FeaturedArtist({ artist }) {
  const { name, band, href } = artist;
  const slug = href.split('/').pop();
  const photo = href.startsWith('/guitar/') && portraits[slug];
  return (
    <a className="mf-artist" href={href}>
      <span className="mf-portrait">
        {photo ? (
          <img alt="" className="mf-guitarist" src={portraitPath(slug, true)}
            style={{ width: photo.zoom * 100 + '%', transform: `translate(-${photo.x}%, -${photo.y}%)` }} />
        ) : <img alt="" src={`/images/drummers/${slug}-100w.webp`} />}
      </span>
      <span><strong>{name}</strong><small>{band}</small></span>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="m9 6 6 6-6 6" />
      </svg>
    </a>
  );
}

export default function InstrumentHome({ theme, dark, entrances, newsletter }) {
  return (
    <main className="mf-landing" style={{
      '--page': theme.background, '--ink': theme.text, '--line': theme.border, '--muted': theme.secondaryText,
    }}>
      <style>{style}</style>
      {entrances}
      <div className="mf-content">
        <div className="mf-picks">
          {groups.map(({ heading, directory, label, artists }) => (
            <section key={directory} aria-label={heading} style={{
              '--tone': directory === '/drummers' ? theme.artistLink : dark ? '#52bfff' : '#0069a6',
            }}>
              <header>
                <h2>{heading}</h2>
                <a href={directory}>{label} →</a>
              </header>
              {artists.map(artist => <FeaturedArtist key={artist.href} artist={artist} />)}
            </section>
          ))}
        </div>
        {newsletter}
        <footer className="mf-foot">
          <strong>METAL<span>FORGE</span></strong>
          <a href="/gear">Gear</a>
          <a href="/tools">Tools</a>
          <a href="/quiz">Drummer quiz</a>
          <a href="/facts">Quick facts</a>
          <a href="/privacy">Privacy</a>
          <a href="/guitar#photos">Guitar photo credits</a>
          {directories.map(([title, links]) => (
            <details key={title}>
              <summary>{title}</summary>
              <nav aria-label={title}>
                {links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
              </nav>
            </details>
          ))}
        </footer>
      </div>
    </main>
  );
}
