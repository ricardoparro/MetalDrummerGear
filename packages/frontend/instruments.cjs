// Shared by the first paint and React. Only static editorial copy goes into this markup.
const title = 'MetalForge — Metal Drummer Gear Database & Guitar Rigs';
const description = 'Explore metal drummer gear, drum kits and cymbals from Lars Ulrich to Dave Lombardo. Compare metal guitarists’ signature guitars, pickups and playing techniques.';

const entrances = [
  ['drums', '/drummers', 'Drums', 'Drummers, kits & cymbals'],
  ['guitar', '/guitar', 'Guitar', 'Guitarists, pickups & tone'],
];

// Keep the preload scanner, first paint and React on the same resource.
const widths = [480, 768];
const sizes = '(max-width: 720px) calc(100vw - 28px), (max-width: 1220px) calc(50vw - 34px), 576px';
const images = Object.fromEntries(entrances.map(([instrument]) => {
  const base = `/images/forge-${instrument}`;
  const src = base + '.webp';
  const srcset = [...widths.map(w => `${base}-${w}w.webp ${w}w`), src + ' 1254w'].join(', ');
  return [instrument, { src, srcset, sizes }];
}));

const html = `<style>
@font-face{font-family:Forge;src:url(/fonts/barlow-condensed.woff2) format('woff2');font-style:italic;font-weight:800;font-display:swap}
.mf-home{box-sizing:border-box;max-width:1220px;margin:auto;padding:clamp(28px,4vw,60px) 24px 12px;font-family:Arial,sans-serif}
.mf-home h1,.mf-home h2{font:italic 800 clamp(38px,5.25vw,76px)/1 Forge,Impact,sans-serif;text-transform:uppercase;letter-spacing:-.02em;margin:0}
.mf-home h1{text-align:center;text-wrap:balance;margin:0 0 clamp(24px,3vw,40px)}
.mf-home h1 span{color:#ef403a}
.mf-worlds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.mf-world{width:100%;position:relative;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;padding:clamp(20px,2.4vw,36px);border-radius:14px;min-height:258px;aspect-ratio:1.55;box-sizing:border-box;text-decoration:none;color:white;background:#101012;isolation:isolate;--accent:#ff4c3e}
.mf-world:last-child{--accent:#52bfff}
.mf-world img,.mf-world:before{position:absolute;width:100%;height:100%;inset:0;object-fit:cover;z-index:-2}
.mf-world:before{content:"";z-index:-1;background:linear-gradient(0deg,#030406f5,transparent 70%),linear-gradient(90deg,#03040775,transparent 80%)}
.mf-world:after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 0 1px #ffffff28;border-radius:inherit}
.mf-world:is(:hover,:focus-visible):after{box-shadow:inset 0 0 0 2px var(--accent)}
.mf-world h2{font-size:clamp(56px,6.6vw,92px)}
.mf-world h2:before{content:"";display:block;width:40px;height:4px;transform:skew(-16deg);background:var(--accent);margin-bottom:10px}
.mf-world small{font-size:clamp(14px,1.3vw,18px);margin-top:9px;color:#e2e3e7}
.mf-world svg{position:absolute;right:6%;bottom:10%;width:26px;height:26px;padding:12px;border-radius:50%;background:var(--accent);color:#09090b;box-sizing:content-box}
@media(prefers-reduced-motion:no-preference){.mf-world img{transition:transform .35s ease}.mf-world:hover img{transform:scale(1.045)}}
@media(max-width:720px){.mf-home{padding:24px 14px 0}.mf-home h1{font-size:clamp(36px,9vw,48px)}.mf-worlds{grid-template-columns:1fr;gap:12px}.mf-world{aspect-ratio:2.08;min-height:160px;padding:18px}.mf-world svg{width:20px;height:20px;padding:9px}.mf-world h2{font-size:46px}.mf-world h2:before{margin-bottom:5px;height:3px}.mf-world small{margin-top:5px}}
</style>
<section class="mf-home">
  <h1>Metal drummer gear <span>&amp;</span> guitar rigs</h1>
  <nav aria-label="Choose your instrument" class="mf-worlds">
    ${entrances.map(([instrument, href, label, detail]) => `<a class="mf-world" data-instrument="${instrument}" href="${href}">
      <img src="${images[instrument].src}" srcset="${images[instrument].srcset}" sizes="${sizes}" width="1254" height="625" alt="" fetchpriority="high">
      <h2>${label}</h2><small>${detail}</small>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 20 20 4M5 4h15v15"/></svg>
    </a>`).join('')}
  </nav>
</section>`;

module.exports = { html, title, description, images, widths };
