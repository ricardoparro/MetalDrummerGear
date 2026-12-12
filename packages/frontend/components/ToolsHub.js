import React, { useEffect } from 'react';
import { groups } from '../tool-links.cjs';
import { updateToolsHubMeta } from '../utils/ogMetaTags';

const icons = {
  'gear-compare': 'M3 5h7v14H3z M14 5h7v14h-7z M6 9h1m10 5h1',
  'guitar-compare': 'M13 8l6-6 3 3-6 6M16 11c2 4-2 4-3 6-3 9-14 3-10-4 1-2 3-2 5-3 1-2 2-4 5-2z M9 15l4-4M7 15l2 2',
  'gear-search': 'M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zM16 16l5.5 5.5',
  'setup-builder': 'M4 3v5m0 4v9M2 8h4v4H2zM12 3v10m0 4v4m-2-8h4v4h-4zM20 3v3m0 4v11m-2-15h4v4h-4z',
  'kit-builder': 'M3 9a9 3 0 1 0 18 0 9 3 0 1 0-18 0v8a9 3 0 0 0 18 0V9M7 12v7m10-7v7M4 2l8 6M20 2l-5 5',
  bpm: 'M2 12h5l3-9 4 18 3-9h5',
  quiz: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',
  'kit-quiz': 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 4 3l-1 1v1m0 3h.01',
  'photo-quiz': 'M3 6h5l2-3h4l2 3h5v14H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  'tier-list': 'M3 4h18v16H3zM3 9h18M3 15h18M9 4v16',
  timeline: 'M3 12a9 9 0 1 0 2-6L3 9M3 4v5h5m4-2v5l4 2',
  'name-generator': 'M17 3l4 4L8 20l-5 1 1-5zM14 6l4 4M3 6h6M6 3v6',
};

const css = `
.mf-tools {height:100%; overflow:auto; background:var(--page); color:var(--ink); font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
.mf-tools > div {max-width:1220px; margin:auto; padding:24px 24px 40px; box-sizing:border-box}
.mf-tools a {color:inherit; text-decoration:none}
.mf-tools a:focus-visible {outline:2px solid var(--tone); outline-offset:3px}
.mf-tools .home {display:inline-block; font-size:15px; padding:10px 14px; background:var(--surface); border-radius:8px; border:1px solid var(--line)}
.mf-tools h1 {font-size:clamp(28px,4vw,36px); letter-spacing:-.7px; margin:24px 0 4px; line-height:1.15}
.mf-tools p {margin:0; color:var(--muted)}
.mf-tools h2 {font:italic 800 clamp(22px,2.4vw,27px)/1.2 Forge,Impact,sans-serif; text-transform:uppercase; margin:30px 0 14px}
.mf-tools section > div {display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px}
.mf-tools section a {display:flex; align-items:flex-start; gap:14px; border-radius:12px; border:1px solid var(--line); background:var(--surface); padding:20px 16px}
.mf-tools section a:hover, .mf-tools .home:hover {border-color:var(--tone)}
.mf-tools section svg {flex:none; color:var(--tone)}
.mf-tools section svg:last-child {color:var(--muted); margin:4px 0 0 auto}
.mf-tools strong {display:block; font-size:17px; line-height:1.35; margin-bottom:5px}
.mf-tools small {display:block; font-size:14px; color:var(--muted)}
.mf-tools footer {display:flex; flex-wrap:wrap; gap:16px 24px; margin-top:28px; padding-top:18px; border-top:1px solid var(--line); color:var(--tone)}
.mf-tools footer a:hover {text-decoration:underline}
@media(max-width:980px) {.mf-tools section > div {grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:660px) {
  .mf-tools > div {padding:16px 14px 28px}
  .mf-tools section > div {grid-template-columns:1fr; gap:10px}
  .mf-tools section a {padding:16px 14px; gap:12px}
  .mf-tools h2 {margin-top:24px}
}
`;

function trackTool(tool) {
  window.gtag?.('event', 'tool_hub_click', { tool_id: tool.id, tool_name: tool.title });
}

export default function ToolsHubPage({ theme }) {
  useEffect(() => {
    updateToolsHubMeta();
    window.gtag?.('event', 'page_view', {
      page_title: 'Tools Hub', page_location: window.location.href, page_path: '/tools',
    });
    return () => document.querySelector('script[data-schema="tools-hub"]')?.remove();
  }, []);
  return (
    <main className="mf-tools" style={{
      '--page': theme.background, '--surface': theme.card, '--line': theme.border,
      '--ink': theme.text, '--muted': theme.secondaryText, '--tone': theme.artistLink,
    }}>
      <style>{css}</style>
      <div>
        <a className="home" href="/">← Back to Home</a>
        <h1>MetalForge Tools</h1>
        <p>Compare gear, build a drum kit or tap out a tempo. All tools are free.</p>
        {groups.map(({ heading, items }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <div>
              {items.map(tool => (
                <a key={tool.id} href={tool.route} onClick={() => trackTool(tool)}>
                  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={icons[tool.id]}/></svg>
                  <span><strong>{tool.title}</strong><small>{tool.description}</small></span>
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 6 6 6-6 6"/></svg>
                </a>
              ))}
            </div>
          </section>
        ))}
        <footer><a href="/drummers">Browse all drummers →</a><a href="/guitar">Browse all guitarists →</a></footer>
      </div>
    </main>
  );
}
