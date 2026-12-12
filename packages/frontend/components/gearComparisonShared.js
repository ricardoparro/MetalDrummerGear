import { Platform } from 'react-native';
import { toSlug } from '../utils/urlHelpers';

// Popular matchups for quick picks
export const POPULAR_MATCHUPS = [
  { d1: 'joey-jordison', d2: 'george-kollias', label: 'Speed Demons', emoji: '⚡' },
  { d1: 'lars-ulrich', d2: 'dave-lombardo', label: 'Thrash Titans', emoji: '🤘' },
  { d1: 'mario-duplantier', d2: 'tomas-haake', label: 'Prog Masters', emoji: '🧠' },
  { d1: 'mike-portnoy', d2: 'danny-carey', label: 'Prog Legends', emoji: '🎭' },
  { d1: 'gene-hoglan', d2: 'pete-sandoval', label: 'Death Metal Icons', emoji: '💀' },
  { d1: 'hellhammer', d2: 'inferno', label: 'Black Metal Kings', emoji: '🖤' },
];

// Gear categories for comparison
export const GEAR_CATEGORIES = [
  { key: 'drums', label: 'Drums', emoji: '🥁', color: '#FF6B35' },
  { key: 'snare', label: 'Snare', emoji: '🔊', color: '#4ECDC4' },
  { key: 'cymbals', label: 'Cymbals', emoji: '🎵', color: '#FFE66D' },
  { key: 'hardware', label: 'Hardware', emoji: '⚙️', color: '#95E1D3' },
  { key: 'sticks', label: 'Sticks', emoji: '🪵', color: '#F38181' },
  { key: 'heads', label: 'Heads', emoji: '🎯', color: '#AA96DA' },
];

// ==========================================
// GA4 EVENT TRACKING
// ==========================================

export const trackComparisonView = (d1Slug, d2Slug) => {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'comparison_view', {
      drummer1: d1Slug,
      drummer2: d2Slug,
      comparison_slug: `${d1Slug}-vs-${d2Slug}`,
    });
  }
};

export const trackBuildYourOwnClick = (source, d1Slug = null, d2Slug = null) => {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'comparison_build_your_own_click', {
      source: source, // 'beginner-guide', 'kit-builder'
      drummer1: d1Slug,
      drummer2: d2Slug,
    });
  }
};

export const trackComparisonGenerate = (d1Slug, d2Slug, source) => {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'comparison_generate', {
      drummer1: d1Slug,
      drummer2: d2Slug,
      source: source, // 'dropdown', 'quick-pick', 'random', 'url'
    });
  }
};

export const trackComparisonShare = (platform, d1Slug, d2Slug) => {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'comparison_share', {
      platform: platform,
      drummer1: d1Slug,
      drummer2: d2Slug,
    });
  }
};

export const trackComparisonVote = (winnerId, d1Slug, d2Slug) => {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'comparison_vote', {
      winner: winnerId,
      drummer1: d1Slug,
      drummer2: d2Slug,
    });
  }
};

export const trackComparisonAffiliateClick = (brand, gearType, drummerSlug) => {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'comparison_affiliate_click', {
      brand: brand,
      gear_type: gearType,
      drummer: drummerSlug,
    });
  }
};

export const trackComparisonSwitch = () => {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'comparison_switch_drummers');
  }
};

// ==========================================
// TOP 20 COMPARISON PAIRS FOR SEO (Issue #732)
// High-traffic matchups for auto-generation and sitemap
// ==========================================

export const TOP_20_COMPARISONS = [
  { d1: 'joey-jordison', d2: 'lars-ulrich', label: 'Joey Jordison vs Lars Ulrich', category: 'Icons' },
  { d1: 'lars-ulrich', d2: 'dave-lombardo', label: 'Lars Ulrich vs Dave Lombardo', category: 'Thrash' },
  { d1: 'joey-jordison', d2: 'george-kollias', label: 'Joey Jordison vs George Kollias', category: 'Speed' },
  { d1: 'mario-duplantier', d2: 'tomas-haake', label: 'Mario Duplantier vs Tomas Haake', category: 'Prog' },
  { d1: 'mike-portnoy', d2: 'danny-carey', label: 'Mike Portnoy vs Danny Carey', category: 'Prog' },
  { d1: 'gene-hoglan', d2: 'pete-sandoval', label: 'Gene Hoglan vs Pete Sandoval', category: 'Death' },
  { d1: 'hellhammer', d2: 'inferno', label: 'Hellhammer vs Inferno', category: 'Black' },
  { d1: 'brann-dailor', d2: 'mario-duplantier', label: 'Brann Dailor vs Mario Duplantier', category: 'Prog' },
  { d1: 'dave-lombardo', d2: 'gene-hoglan', label: 'Dave Lombardo vs Gene Hoglan', category: 'Legends' },
  { d1: 'matt-halpern', d2: 'alex-bent', label: 'Matt Halpern vs Alex Bent', category: 'Modern' },
  { d1: 'nicko-mcbrain', d2: 'vinnie-paul', label: 'Nicko McBrain vs Vinnie Paul', category: 'Classic' },
  { d1: 'charlie-benante', d2: 'dave-lombardo', label: 'Charlie Benante vs Dave Lombardo', category: 'Thrash' },
  { d1: 'eloy-casagrande', d2: 'joey-jordison', label: 'Eloy Casagrande vs Joey Jordison', category: 'Icons' },
  { d1: 'george-kollias', d2: 'flo-mounier', label: 'George Kollias vs Flo Mounier', category: 'Tech' },
  { d1: 'danny-carey', d2: 'tomas-haake', label: 'Danny Carey vs Tomas Haake', category: 'Prog' },
  { d1: 'chris-adler', d2: 'brann-dailor', label: 'Chris Adler vs Brann Dailor', category: 'Groove' },
  { d1: 'joey-jordison', d2: 'vinnie-paul', label: 'Joey Jordison vs Vinnie Paul', category: 'Icons' },
  { d1: 'matt-garstka', d2: 'matt-halpern', label: 'Matt Garstka vs Matt Halpern', category: 'Djent' },
  { d1: 'inferno', d2: 'george-kollias', label: 'Inferno vs George Kollias', category: 'Extreme' },
  { d1: 'mike-portnoy', d2: 'mike-mangini', label: 'Mike Portnoy vs Mike Mangini', category: 'DT' },
];

// ==========================================
// URL UTILITIES
// ==========================================

export function isGearComparisonToolPage() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;
  const pathname = window.location.pathname;
  // Support both /tools/compare and /compare routes (Issue #732)
  return pathname === '/tools/compare' ||
         pathname === '/tools/compare/' ||
         pathname.startsWith('/tools/compare/') ||
         pathname === '/compare' ||
         pathname === '/compare/' ||
         (pathname.startsWith('/compare/') && !pathname.startsWith('/compare/gear'));
}

// Check if using the short /compare route
export function isShortCompareRoute() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;
  const pathname = window.location.pathname;
  return pathname === '/compare' ||
         pathname === '/compare/' ||
         (pathname.startsWith('/compare/') && !pathname.startsWith('/compare/gear'));
}

export function getComparisonSlugsFromURL() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return { d1: null, d2: null };
  const pathname = window.location.pathname.toLowerCase().replace(/\/$/, '');

  // Check for SEO URL pattern: /tools/compare/joey-jordison-vs-george-kollias
  const toolsMatch = pathname.match(/^\/tools\/compare\/([a-z0-9-]+)-vs-([a-z0-9-]+)$/i);
  if (toolsMatch) {
    return { d1: toolsMatch[1], d2: toolsMatch[2] };
  }

  // Check for short URL pattern: /compare/joey-jordison-vs-george-kollias (Issue #732)
  const shortMatch = pathname.match(/^\/compare\/([a-z0-9-]+)-vs-([a-z0-9-]+)$/i);
  if (shortMatch) {
    return { d1: shortMatch[1], d2: shortMatch[2] };
  }

  // Check for query params: /tools/compare?d1=joey-jordison&d2=george-kollias
  const params = new URLSearchParams(window.location.search);
  return {
    d1: params.get('d1') || null,
    d2: params.get('d2') || null,
  };
}

export function updateComparisonURL(d1Slug, d2Slug, useHistory = true) {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return;

  // Preserve the route type (Issue #732) - use /compare if user came from /compare
  const useShortRoute = isShortCompareRoute();
  const baseRoute = useShortRoute ? '/compare' : '/tools/compare';

  const params = new URLSearchParams(window.location.search);
  params.delete('d1');
  params.delete('d2');
  let newPath;
  if (d1Slug && d2Slug) {
    // Use SEO-friendly URL
    newPath = `${baseRoute}/${d1Slug}-vs-${d2Slug}`;
  } else {
    newPath = baseRoute;
    if (d1Slug) params.set('d1', d1Slug);
    if (d2Slug) params.set('d2', d2Slug);
  }
  // Keep CI exclusions and campaign attribution when changing pairs.
  if (params.size) newPath += '?' + params.toString();
  if (newPath === window.location.pathname + window.location.search) return;
  if (useHistory) {
    window.history.pushState({}, '', newPath);
  } else {
    window.history.replaceState({}, '', newPath);
  }
}

// ==========================================
// META TAG UTILITIES
// ==========================================

export function updateGearComparisonToolMeta(drummer1 = null, drummer2 = null) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;

  const setMeta = (name, content, isProperty = false) => {
    const attr = isProperty ? 'property' : 'name';
    let meta = document.querySelector(`meta[${attr}="${name}"]`);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute(attr, name);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  };

  let title, description, url, image;

  if (drummer1 && drummer2) {
    title = `${drummer1.name} vs ${drummer2.name} - Gear Setup Comparison | MetalForge`;
    description = `Compare ${drummer1.name}'s (${drummer1.band}) complete gear setup with ${drummer2.name}'s (${drummer2.band}). Side-by-side drums, cymbals, hardware, and more. Who has the better kit?`;
    url = `https://metalforge.io/tools/compare/${toSlug(drummer1.name)}-vs-${toSlug(drummer2.name)}`;
    image = `https://metalforge.io/api/og/compare?d1=${encodeURIComponent(drummer1.name)}&d2=${encodeURIComponent(drummer2.name)}`;
  } else {
    title = 'Gear Comparison Tool - Side-by-Side Drummer Setup Battles | MetalForge';
    description = 'Compare any two metal drummers\' complete gear setups side-by-side. Drums, cymbals, hardware, and more. Find out who has the ultimate kit!';
    url = typeof window !== 'undefined' && /^\/compare\/?$/.test(window.location.pathname)
      ? 'https://metalforge.io/compare' : 'https://metalforge.io/tools/compare';
    image = 'https://metalforge.io/og-image.png';
  }

  document.title = title;

  setMeta('description', description);
  setMeta('keywords', 'drum comparison, drummer gear, metal drummer equipment, drum kit comparison, ' +
    (drummer1 ? `${drummer1.name} gear, ` : '') +
    (drummer2 ? `${drummer2.name} gear, ` : '') +
    'metal drumming, drum setup battle');
  setMeta('og:title', title, true);
  setMeta('og:description', description, true);
  setMeta('og:url', url, true);
  setMeta('og:type', 'website', true);
  setMeta('og:image', image, true);
  setMeta('twitter:card', 'summary_large_image');
  setMeta('twitter:title', title);
  setMeta('twitter:description', description);
  setMeta('twitter:image', image);

  // Update canonical URL
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);

  // Add structured data
  injectComparisonSchema(drummer1, drummer2);
}

function injectComparisonSchema(drummer1, drummer2) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;

  // Remove existing schema
  const existing = document.querySelector('script[data-schema="gear-comparison-tool"]');
  if (existing) existing.remove();

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Metal Drummer Gear Comparison Tool",
    "description": "Compare any two metal drummers' complete gear setups side-by-side",
    "url": "https://metalforge.io/tools/compare",
    "applicationCategory": "MusicApplication",
    "operatingSystem": "Web Browser",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "publisher": {
      "@type": "Organization",
      "name": "MetalForge",
      "url": "https://metalforge.io"
    }
  };

  // Add comparison-specific data if both drummers selected
  if (drummer1 && drummer2) {
    schema.url = getShareUrl(toSlug(drummer1.name), toSlug(drummer2.name));
    schema["mainEntity"] = {
      "@type": "ItemList",
      "name": `${drummer1.name} vs ${drummer2.name} Gear Comparison`,
      "itemListElement": [
        {
          "@type": "Person",
          "name": drummer1.name,
          "jobTitle": "Drummer",
          "memberOf": { "@type": "MusicGroup", "name": drummer1.band }
        },
        {
          "@type": "Person",
          "name": drummer2.name,
          "jobTitle": "Drummer",
          "memberOf": { "@type": "MusicGroup", "name": drummer2.band }
        }
      ]
    };
  }

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-schema', 'gear-comparison-tool');
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

export const getShareUrl = (d1Slug, d2Slug) => {
  return `https://metalforge.io/tools/compare/${d1Slug}-vs-${d2Slug}`;
};
