#!/usr/bin/env node
/**
 * Post-build script to inject Google Analytics, performance hints, and LCP optimizations
 * into the Expo web build (Issues #535, #752 - Mobile Performance Optimization)
 */

const fs = require('fs');
const path = require('path');

const { buildGaScript, GA_ID } = require('./ga-loader.cjs');
const instruments = require('../instruments.cjs');

// Issue #5036: live drummer-roster count for the critical-hero HTML below,
// so it self-corrects on every future roster change instead of drifting from
// a hand-typed literal (was "60" since #752, roster is now 72).
const drummersPath = path.join(__dirname, '../../../api/drummers/index.js');
const drummersContent = fs.readFileSync(drummersPath, 'utf-8');
const drummersArrayMatch = drummersContent.match(/const drummers = (\[[\s\S]*?\]);[\s\S]*?export default function handler/);
if (!drummersArrayMatch) {
  console.error('❌ Could not extract drummers array from api/drummers/index.js');
  process.exit(1);
}
const DRUMMER_COUNT = eval(drummersArrayMatch[1]).length;

// Issue #10050 (L4 perf: /cymbals and /drumsticks chronically slow, LCP
// ~12.6s): both hub pages are React.lazy() components (reverted to lazy in
// #7549 after eagerly bundling them regressed TBT site-wide), so their real
// H1/intro only paints once that chunk loads. Their content is static (no
// per-slug data), so — unlike the article/list hero swap below, which needs
// a network round-trip to a per-slug endpoint — the real text can be read
// straight from the same source module at build time and inlined, no fetch
// required. Source of truth stays data/{cymbal,drumstick}ReferencePages.js.
function extractPillarPage(relPath) {
  const filePath = path.join(__dirname, relPath);
  const content = fs.readFileSync(filePath, 'utf-8');
  const match = content.match(/export const PILLAR_PAGE = (\{[\s\S]*?\n\});/);
  if (!match) {
    console.error(`❌ Could not extract PILLAR_PAGE from ${relPath}`);
    process.exit(1);
  }
  return eval(`(${match[1]})`);
}
const CYMBALS_PILLAR = extractPillarPage('../data/cymbalReferencePages.js');
const DRUMSTICKS_PILLAR = extractPillarPage('../data/drumstickReferencePages.js');

// Performance hints - preconnect and dns-prefetch for faster loading (Issue #535)
const perfHints = `
    <!-- Performance Hints (Issue #535) -->
    <link rel="preconnect" href="https://metalforge.io" crossorigin>
    <link rel="preconnect" href="https://upload.wikimedia.org" crossorigin>
    <link rel="dns-prefetch" href="https://i.ytimg.com">
    <link rel="dns-prefetch" href="https://www.googletagmanager.com">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`;

const gaScript = buildGaScript();

// Google AdSense loader (Issue: AdSense integration). Injected post-export
// because `expo export` regenerates dist/index.html and drops custom <head>
// content from web/index.html — same reason GA is injected here. The publisher
// ID is public by design (visible in page source on every AdSense site).
const ADSENSE_CLIENT = 'ca-pub-5315819228790971';
const adsenseScript = `
    <!-- Google AdSense -->
    <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossorigin>
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>`;

// LCP Optimization (#752): Dynamic preload for weekly spotlight image
// Minified script to reduce parsing time
// Issue #4408: pick the exact responsive variant the DrummerSpotlight <img
// srcset> will resolve to (CSS width * devicePixelRatio, snapped to the
// nearest of 100/200/400w) instead of a DPR-unaware media query — otherwise
// this preload fetches a different file than the image renders, downloading
// the spotlight photo twice on any screen with devicePixelRatio > 1.
// Issue #4470: the `href` snap-to-width above only matches what a plain
// `src` render would fetch. DrummerSpotlight actually renders via
// `ImageWithFallback`, which emits `<img srcset sizes>` (see
// generateLocalDrummerSrcSet()/getSizesAttribute('spotlight') in
// imageUtils.js) — per the preload-matching spec, a bare `href` preload
// does not dedupe against an `<img srcset>` consumer even when it happens
// to compute the same URL. Mirroring the same srcset/sizes list here via
// imageSrcset/imageSizes makes the browser resolve both to the identical
// candidate, so the preload and the render share one fetch.
const spotlightPreload = `
    <!-- LCP: Spotlight Image Preload (#752, #4470) -->
    <script>(function(){if(location.pathname!=='/drummers'&&location.pathname!=='/drummers/')return;var r=['tomas-haake','danny-carey','dave-lombardo','lars-ulrich','mario-duplantier','gene-hoglan','joey-jordison','george-kollias','brann-dailor','chris-adler'],w=Math.floor((Date.now()-1704067200000)/604800000),d=r[w%10];var cw=window.matchMedia('(max-width:479px)').matches?100:140;var tw=cw*(window.devicePixelRatio||1);var sfx=tw<=100?'-100w':tw<=200?'-200w':tw<=400?'-400w':'';var base='/images/drummers/'+d;var l=document.createElement('link');l.rel='preload';l.href=base+sfx+'.webp';l.imageSrcset=base+'-100w.webp 100w, '+base+'-200w.webp 200w, '+base+'-400w.webp 400w, '+base+'.webp 800w';l.imageSizes='(max-width: 479px) 100px, 140px';l.as='image';l.type='image/webp';l.fetchPriority='high';document.head.appendChild(l);})();</script>`;

// Start the route's actual content ahead of third-party scripts and Expo.
// One matching responsive preload per entrance avoids fetching both the
// mobile candidate and the full desktop photo.
const firstPaint = `
    <!-- Route-specific first paint -->
    <script>
      (function () {
        if (location.pathname === '/') {
          ${JSON.stringify(Object.values(instruments.images))}.forEach(function (image) {
            var link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.imageSrcset = image.srcset;
            link.imageSizes = image.sizes;
            link.fetchPriority = 'high';
            document.head.appendChild(link);
          });
          return;
        }
        var route = location.pathname.match(/^\\/(list|article)s\\/([a-z0-9-]+)\\/?$/);
        if (!route) return;
        window.__mfPreview = fetch('/api/' + route[1] + '-preview/' + route[2], {priority:'high'})
          .then(function (res) { return res.ok ? res.json() : null; })
          .catch(function () { return null; });
      })();
    </script>`;

// The preview is ready before the lazy article or ranking. React clears
// #root on its first (loading) render. Keep the actual title and introduction
// readable until the page heading replaces them, without moving the layout.
const readingHero = `
    <script>
      (function (preview) {
        if (!preview) return;
        var hero = document.getElementById('critical-hero');
        var root = hero.parentNode;
        var path = location.pathname;
        hero.style.cssText = 'box-sizing:border-box;position:fixed;inset:0;background:#0a0a0a;z-index:10;padding:164px max(20px,calc((100vw - 880px)/2)) 0;text-align:center;overflow:auto';
        var loading = document.createElement('div');
        loading.className = 'skeleton';
        loading.style.cssText = 'border-radius:8px;height:96px';
        hero.replaceChildren(loading);
        preview.then(function (data) {
          if (!hero.isConnected || location.pathname !== path) return;
          if (!data || !data.title) { hero.textContent = 'Loading…'; return; }
          var title = document.createElement('h1'), intro = document.createElement('p');
          var icon = document.createElement('div');
          icon.style.cssText = 'font-size:48px;margin-bottom:12px';
          icon.textContent = data.emoji || '';
          title.style.cssText = 'font-size:28px;line-height:1.3;margin:0 0 12px';
          title.textContent = data.title;
          intro.style.cssText = 'margin:auto;max-width:600px;font-size:16px;line-height:1.6;color:#c8c8cf';
          intro.textContent = data.description || '';
          hero.replaceChildren(icon, title, intro);

          var observer = new MutationObserver(function () {
            if (location.pathname !== path || root.querySelector('h1, [role=alert], #reading-unavailable')) finish();
          });
          function finish() {
            observer.disconnect();
            clearTimeout(timeout);
            hero.remove();
            root.inert = false;
          }
          // Fail open if an application error prevents a heading from mounting.
          var timeout = setTimeout(finish, 12000);
          observer.observe(root, {childList:true, subtree:true});
          root.before(hero);
          root.inert = true;
        });
      })(window.__mfPreview);
    </script>`;

// LCP Optimization (Issue #10050): /cymbals and /drumsticks hero swap. Same
// critical-hero swap target as the article/list scripts above, but no fetch
// — the real title/intro are static and known at build time, so this runs
// synchronously the moment the DOM node exists (placed right after the
// critical-hero markup itself), with no flash-of-generic-hero window at all.
const hubHeroData = JSON.stringify({
  '/cymbals': [CYMBALS_PILLAR.h1, CYMBALS_PILLAR.intro],
  '/gear/cymbals': [CYMBALS_PILLAR.h1, CYMBALS_PILLAR.intro],
  '/drumsticks': [DRUMSTICKS_PILLAR.h1, DRUMSTICKS_PILLAR.intro],
  '/gear/sticks': [DRUMSTICKS_PILLAR.h1, DRUMSTICKS_PILLAR.intro],
});
const hubHeroSwapScript = `
      <!-- LCP: Gear hub hero swap (#10050) -->
      <script>(function(){var d=${hubHeroData};var p=location.pathname.replace(/\\/+$/,'')||'/';var c=d[p];if(!c)return;var h=document.querySelector('#critical-hero h1'),pEl=document.querySelector('#critical-hero p');if(h)h.textContent=c[0];if(pEl){pEl.textContent=c[1];pEl.style.fontSize='16px';pEl.style.lineHeight='24px';pEl.style.maxWidth='600px'}})();</script>`;

// Critical CSS for fast FCP (Issues #535, #752)
const criticalCSS = `
    <style>
      /* Critical CSS for fast FCP (#535, #752) */
      body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:#0a0a0a;color:#fff;-webkit-font-smoothing:antialiased}
      #root{min-height:100vh;display:flex;flex:1;background:#0a0a0a}
      /* Skeleton animation */
      @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
      .skeleton{background:linear-gradient(90deg,#1e1e1e 25%,#2a2a2a 50%,#1e1e1e 75%);background-size:200% 100%;animation:shimmer 1.5s infinite}
      /* LCP element priority */
      #critical-hero h1{content-visibility:visible}
    </style>`;

// LCP Optimization (#752): Critical hero HTML that shows before React hydrates
// This content matches the HeroSection component exactly
// Preserve deep-link hero swaps. Paint the actual entrances only on /.
const instrumentHero = `
<script>
if (location.pathname === '/') {
  const hero = document.getElementById('critical-hero');
  hero.style.cssText = 'background:#0a0a0a;color:white;padding-top:52px;min-height:100vh';
  hero.innerHTML = ${JSON.stringify(instruments.html)};
  document.title = ${JSON.stringify(instruments.title)};
}
document.addEventListener('click', function(event) {
  const link = event.target.closest('a[data-instrument]');
  if (link) window.gtag('event','instrument_select_' + link.dataset.instrument,{instrument:link.dataset.instrument, destination_page:link.pathname});
});
</script>`;

const criticalHeroHTML = `
      <!-- LCP Optimization (#752): Critical inline HTML for fast above-fold render -->
      <div id="critical-hero" style="display:flex;flex-direction:column;min-height:100vh;background:#0a0a0a">
        <div style="position:relative;padding:48px 20px 32px;display:flex;flex-direction:column;align-items:center;text-align:center;background:radial-gradient(ellipse at 50% 0%,rgba(220,38,38,0.08) 0%,transparent 60%)">
          <div style="font-size:48px;margin-bottom:8px">🥁</div>
          <h1 style="font-size:28px;font-weight:700;color:#fff;margin:0 0 12px;line-height:1.3">Discover what pro metal<br/>drummers actually use</h1>
          <p style="font-size:14px;color:#a1a1aa;margin:0">${DRUMMER_COUNT} drummers • 500+ gear items • Verified setups</p>
        </div>
        <div style="display:flex;gap:12px;padding:0 16px;margin-bottom:12px">
          <div style="flex:1;height:44px;border-radius:8px;background:#141414"></div>
          <div style="flex:1;height:44px;border-radius:8px;background:#dc2626"></div>
        </div>
        <div style="margin:0 16px 16px;padding:20px;border-radius:16px;background:#141414;min-height:200px">
          <div style="display:flex;align-items:center;gap:4px;margin-bottom:16px">
            <span style="font-size:12px;font-weight:600;color:#f59e0b">⭐ DRUMMER SPOTLIGHT</span>
          </div>
          <div style="display:flex;gap:16px">
            <div style="width:100px;height:100px;border-radius:12px;background:#1e1e1e" class="skeleton"></div>
            <div style="flex:1">
              <div style="height:24px;width:60%;border-radius:4px;background:#1e1e1e;margin-bottom:8px" class="skeleton"></div>
              <div style="height:16px;width:40%;border-radius:4px;background:#1e1e1e;margin-bottom:16px" class="skeleton"></div>
              <div style="height:12px;width:80%;border-radius:4px;background:#1e1e1e;margin-bottom:6px" class="skeleton"></div>
              <div style="height:12px;width:70%;border-radius:4px;background:#1e1e1e" class="skeleton"></div>
            </div>
          </div>
        </div>
        <div style="padding:0 16px">
          <div style="height:80px;border-radius:12px;background:#141414;margin-bottom:12px" class="skeleton"></div>
          <div style="height:80px;border-radius:12px;background:#141414;margin-bottom:12px" class="skeleton"></div>
          <div style="height:80px;border-radius:12px;background:#141414" class="skeleton"></div>
        </div>
      </div>`;

// Organization + WebSite + SearchAction JSON-LD (Issue #3727). AI crawlers
// (GPTBot, ClaudeBot, PerplexityBot, etc.) don't execute JS, so the equivalent
// schema that App.js's updateDocumentMeta() writes client-side is invisible to
// them. Injected here, at build time, for the same reason GA/AdSense are:
// `expo export` regenerates dist/index.html from app.json, dropping this kind
// of custom <head> content. data-schema="main" matches the selector
// updateDocumentMeta() queries for, so client-side hydration updates this same
// node in place instead of creating a duplicate.
const homepageSchema = JSON.stringify([
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://metalforge.io/#website',
    'name': 'MetalForge',
    'alternateName': 'Metal Drummer Gear',
    'description': 'Discover metal drummers’ kits and cymbals, guitarists’ signature gear and original practice guides.',
    'url': 'https://metalforge.io/',
    'publisher': { '@id': 'https://metalforge.io/#organization' },
    'potentialAction': {
      '@type': 'SearchAction',
      'target': {
        '@type': 'EntryPoint',
        'urlTemplate': 'https://metalforge.io/tools/gear-search?q={search_term_string}'
      },
      'query-input': 'required name=search_term_string'
    }
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://metalforge.io/#organization',
    'name': 'MetalForge',
    'alternateName': 'Metal Drummer Gear',
    'url': 'https://metalforge.io/',
    'description': 'Metal drummer gear, signature licks, guitar rigs and practice guides.',
    'logo': {
      '@type': 'ImageObject',
      'url': 'https://metalforge.io/logo.png'
    }
  }
]);
const homepageSchemaScript = `
    <script type="application/ld+json" data-schema="main">${homepageSchema}</script>`;

module.exports = { buildGaScript, GA_ID };

const indexPath = path.join(__dirname, '../dist/index.html');

if (require.main === module) try {
  let html = fs.readFileSync(indexPath, 'utf8');
  let injectedSomething = false;
  
  // Check if GA is already injected
  if (!html.includes(GA_ID)) {
    // Inject GA after <head> tag
    html = html.replace('<head>', '<head>' + gaScript);
    console.log(`✅ Injected GA4 (${GA_ID})`);
    injectedSomething = true;
  } else {
    console.log('✅ GA4 already present');
  }

  // Check if AdSense loader is already injected
  if (!html.includes('adsbygoogle.js')) {
    // Inject AdSense after <head> tag
    html = html.replace('<head>', '<head>' + adsenseScript);
    console.log(`✅ Injected AdSense (${ADSENSE_CLIENT})`);
    injectedSomething = true;
  } else {
    console.log('✅ AdSense already present');
  }

  // Check if performance hints are already injected
  if (!html.includes('Performance Hints')) {
    // Inject performance hints at the very start of <head>
    html = html.replace('<head>', '<head>' + perfHints);
    console.log('✅ Injected performance hints (preconnect, dns-prefetch)');
    injectedSomething = true;
  } else {
    console.log('✅ Performance hints already present');
  }
  
  // Inject spotlight image preload (#752)
  if (!html.includes('Spotlight Image Preload')) {
    html = html.replace('</head>', spotlightPreload + '\n  </head>');
    console.log('✅ Injected spotlight image preload (#752)');
    injectedSomething = true;
  }

  if (!html.includes('Route-specific first paint')) {
    // Choose the image after the viewport is known. Before this tag mobile
    // Chrome assumes a 980px layout and downloads the desktop image as well.
    html = html.replace(perfHints, () => perfHints + firstPaint);
    injectedSomething = true;
  }

  // Check if critical CSS is already injected (update marker to new version)
  if (!html.includes('Critical CSS for fast FCP (#535, #752)')) {
    // Remove old critical CSS if present
    html = html.replace(/<style>\s*\/\* Critical CSS for fast FCP \(Issue #535\)[\s\S]*?<\/style>/, '');
    // Inject new critical CSS
    html = html.replace('</head>', criticalCSS + '\n  </head>');
    console.log('✅ Injected critical CSS (#752)');
    injectedSomething = true;
  } else {
    console.log('✅ Critical CSS already present');
  }
  
  // Inject critical hero HTML (#752) - check for actual hero div, not just the id reference
  if (!html.includes('id="critical-hero"')) {
    // Expo's createRoot replaces the placeholder at first render. Keep
    // scripts outside #root so they can never be mistaken for mounted UI.
    html = html.replace(/<div id="root">\s*<\/div>/g,
      () => '<div id="root">' + criticalHeroHTML + '\n    </div>' + readingHero + instrumentHero + hubHeroSwapScript);
    if (html.includes('id="critical-hero"')) {
      console.log('✅ Injected critical hero HTML (#752)');
      injectedSomething = true;
    } else {
      console.log('⚠️  Could not inject critical hero HTML (root element pattern not found)');
    }
  }
  
  // Inject Organization/WebSite/SearchAction JSON-LD (Issue #3727)
  if (!html.includes('data-schema="main"')) {
    html = html.replace('</head>', homepageSchemaScript + '\n  </head>');
    console.log('✅ Injected homepage JSON-LD (Organization/WebSite/SearchAction, #3727)');
    injectedSomething = true;
  } else {
    console.log('✅ Homepage JSON-LD already present');
  }

  if (injectedSomething) {
    fs.writeFileSync(indexPath, html);
  }
  
  console.log('✅ Build optimization complete');
} catch (error) {
  console.error('❌ Failed to inject scripts:', error.message);
  process.exit(1);
}
