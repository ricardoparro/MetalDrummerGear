/**
 * TierListBuilder - Interactive drag-and-drop tier list maker
 * Issue #763: Metal Drummer Tier List Builder — Viral Community Ranking Tool
 * 
 * Features:
 * - Drag-and-drop interface (S/A/B/C/D/F tiers)
 * - All drummers as draggable cards (photo + name + band)
 * - Preset categories: Technical Skill, Influence, Speed, Showmanship, Custom
 * - Generate shareable PNG images (1080x1080)
 * - MetalForge branding (subtle watermark)
 * - Shareable URLs: /tier-list/[unique-id]
 * - Mobile-optimized touch interactions
 * - Dark metal theme with tier colors
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Modal,
} from 'react-native';
import { setCanonical } from '../utils/ogMetaTags';
import { colors } from '../colors';
import { fontSize, fontWeight, lineHeight } from '../typography';
import { spacing } from '../spacing';
import { injectWebApplicationSchema, TOOL_SCHEMAS } from '../utils/webApplicationSchema';

// ==========================================
// TIER CONFIGURATION
// ==========================================

export const TIER_CONFIG = {
  S: { label: 'S', color: '#ff7f7f', textColor: '#000000', description: 'God Tier' },
  A: { label: 'A', color: '#ffbf7f', textColor: '#000000', description: 'Excellent' },
  B: { label: 'B', color: '#ffdf7f', textColor: '#000000', description: 'Great' },
  C: { label: 'C', color: '#ffff7f', textColor: '#000000', description: 'Good' },
  D: { label: 'D', color: '#bfff7f', textColor: '#000000', description: 'Average' },
  F: { label: 'F', color: '#7fbfff', textColor: '#000000', description: 'Below Average' },
};

export const TIER_ORDER = ['S', 'A', 'B', 'C', 'D', 'F'];

// ==========================================
// PRESET CATEGORIES
// ==========================================

export const PRESET_CATEGORIES = [
  { id: 'custom', name: 'Custom', emoji: '🎨', description: 'Create your own tier list' },
  { id: 'technical', name: 'Technical Skill', emoji: '🎯', description: 'Raw technical ability' },
  { id: 'influence', name: 'Influence', emoji: '🌟', description: 'Impact on drumming' },
  { id: 'speed', name: 'Speed', emoji: '⚡', description: 'Pure velocity' },
  { id: 'showmanship', name: 'Showmanship', emoji: '🎭', description: 'Stage presence' },
  { id: 'versatility', name: 'Versatility', emoji: '🎪', description: 'Range of styles' },
  { id: 'power', name: 'Power', emoji: '💪', description: 'Hard-hitting ability' },
];

// ==========================================
// GA4 EVENT TRACKING
// ==========================================

export const trackTierListEvent = (action, params = {}) => {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', `tier_list_${action}`, params);
  }
};

// ==========================================
// URL & SHARING UTILITIES
// ==========================================

const generateUniqueId = () => {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let id = '';
  for (let i = 0; i < 8; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
};

export const getTierListShareUrl = (id) => {
  return `https://metalforge.io/tier-list/${id}`;
};

export const getShareText = (category) => {
  const categoryName = PRESET_CATEGORIES.find(c => c.id === category)?.name || 'Custom';
  return `Check out my Metal Drummer ${categoryName} Tier List! 🤘🥁`;
};

// ==========================================
// META TAG UPDATES
// ==========================================

export const updateTierListMeta = (category = 'custom') => {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  
  const categoryInfo = PRESET_CATEGORIES.find(c => c.id === category) || PRESET_CATEGORIES[0];
  const title = `Metal Drummer Tier List: ${categoryInfo.name} | MetalForge`;
  const description = `Create and share your metal drummer tier list. ${categoryInfo.description}. Drag and drop to rank the best drummers in metal!`;
  
  document.title = title;
  setCanonical('https://metalforge.io/tools/tier-list');
  
  // Update meta tags
  const metaTags = {
    'description': description,
    'og:title': title,
    'og:description': description,
    'og:type': 'website',
    'og:url': 'https://metalforge.io/tools/tier-list',
    'og:image': 'https://metalforge.io/images/og/tier-list.png',
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
  };
  
  Object.entries(metaTags).forEach(([name, content]) => {
    const selector = name.startsWith('og:') || name.startsWith('twitter:')
      ? `meta[property="${name}"]`
      : `meta[name="${name}"]`;
    let meta = document.querySelector(selector);
    if (meta) {
      meta.setAttribute('content', content);
    }
  });
  
  // Inject WebApplication schema for SEO (Issue #778)
  injectWebApplicationSchema({
    ...TOOL_SCHEMAS.tierList,
    description: description, // Use dynamic description based on category
  });
};

// ==========================================
// CHECK IF ON TIER LIST PAGE
// ==========================================

export const isTierListPage = () => {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;
  const pathname = window.location.pathname;
  return pathname === '/tools/tier-list' || 
         pathname === '/tools/tier-list/' ||
         pathname.startsWith('/tier-list/');
};

export const isTierListSharePage = () => {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;
  return window.location.pathname.startsWith('/tier-list/') && 
         window.location.pathname !== '/tier-list/';
};

export const getTierListIdFromUrl = () => {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/tier-list\/([a-z0-9]+)$/);
  return match ? match[1] : null;
};

// ==========================================
// SHARE MODAL
function ShareModal({ visible, onClose, tierData, category }) {
  const [shareUrl, setShareUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [error,setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  
  const handleSaveAndShare = async () => {
    setSaving(true);
    setError('');
    try {
      const id = generateUniqueId();
      const response = await fetch('/api/tier-list', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          category,
          tiers: tierData,
          createdAt: new Date().toISOString(),
        }),
      });
      
      if (!response.ok) throw new Error('Unable to save tier list');
      setShareUrl(getTierListShareUrl(id));
      trackTierListEvent('save', { category, id });
    } catch (err) {
      setError('The share link could not be saved. Try again or download a PNG.');
    } finally {
      setSaving(false);
    }
  };
  
  const handleCopy = async () => {
    if (navigator.clipboard && shareUrl) {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      trackTierListEvent('copy_url', { category });
    }
  };
  
  const handleDownloadImage = async () => {
    setGenerating(true);
    try {
      await generateTierListImage(tierData, category);
      trackTierListEvent('download_image', { category });
    } catch (err) {
      console.error('Failed to generate image:', err);
    } finally {
      setGenerating(false);
    }
  };
  
  const shareOnTwitter = () => {
    const text = getShareText(category);
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl || 'https://metalforge.io/tools/tier-list')}&hashtags=MetalDrummer,TierList,MetalForge`;
    window.open(url, '_blank', 'width=600,height=400');
    trackTierListEvent('share_twitter', { category });
  };
  
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Share Your Tier List</Text>
          
          {!!error && <Text style={{color:'#ff9494',marginBottom:12}}>{error}</Text>}
          {!shareUrl ? (
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleSaveAndShare}
              disabled={saving}
            >
              <Text style={styles.primaryButtonText}>
                {saving ? 'Saving...' : '💾 Generate Share Link'}
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.shareUrlContainer}>
              <Text style={styles.shareUrlLabel}>Share URL:</Text>
              <View style={styles.shareUrlRow}>
                <Text style={styles.shareUrl} numberOfLines={1}>{shareUrl}</Text>
                <TouchableOpacity style={styles.copyButton} onPress={handleCopy}>
                  <Text style={styles.copyButtonText}>{copied ? '✓' : '📋'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          
          <View style={styles.shareButtons}>
            <TouchableOpacity
              disabled={!shareUrl}
              style={[styles.shareButton,{opacity:shareUrl?1:0.5}]}
              onPress={shareOnTwitter}
            >
              <Text style={styles.shareButtonText}>🐦 Twitter/X</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.shareButton}
              onPress={handleDownloadImage}
              disabled={generating}
            >
              <Text style={styles.shareButtonText}>
                {generating ? '⏳ Generating...' : '📷 Download PNG'}
              </Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

// ==========================================
// IMAGE GENERATION (Canvas API)
// ==========================================

const generateTierListImage = async (tierData, category) => {
  if (typeof document === 'undefined') return;
  
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  // 1080x1080 for social media
  const WIDTH = 1080;
  const HEIGHT = 1080;
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  
  // Background
  ctx.fillStyle = colors.bg.primary;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  
  // Header
  const categoryInfo = PRESET_CATEGORIES.find(c => c.id === category) || PRESET_CATEGORIES[0];
  ctx.fillStyle = colors.text.primary;
  ctx.font = 'bold 48px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Metal Drummer Tier List: ${categoryInfo.name}`, WIDTH / 2, 60);
  
  // Fit every player and retain surnames even if one rank contains the entire roster.
  const rowUnits = TIER_ORDER.map(tier => Math.max(2,Math.ceil(tierData[tier].length / 4)));
  const line = 850 / rowUnits.reduce((a,b) => a+b,0);
  let y=100;
  TIER_ORDER.forEach((tier,index) => {
    const height=line*rowUnits[index]-6;
    ctx.fillStyle=colors.bg.secondary;
    ctx.fillRect(20,y,1040,height);
    ctx.fillStyle=TIER_CONFIG[tier].color;
    ctx.fillRect(20,y,70,height);
    ctx.fillStyle='#111';
    ctx.font='bold 34px system-ui';
    ctx.textBaseline='middle';
    ctx.fillText(tier,55,y+height/2);
    ctx.font=`${Math.min(23,line*0.68)}px system-ui`;
    ctx.fillStyle=colors.text.primary;
    tierData[tier].forEach((drummer,i) => {
      ctx.fillText(drummer.name,211+(i%4)*240,y+line*(Math.floor(i/4)+0.5)-3,225);
    });
    y+=height+6;
  });

  // Watermark
  ctx.fillStyle = colors.text.muted;
  ctx.font = '24px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('metalforge.io', WIDTH / 2, HEIGHT - 30);
  
  // MetalForge logo mark
  ctx.fillStyle = colors.brand.primary;
  ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('🔥 MetalForge', WIDTH / 2, HEIGHT - 60);
  
  // Download
  const link = document.createElement('a');
  link.download = `metalforge-tier-list-${category}-${Date.now()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
};

// ==========================================
// MAIN TIER LIST BUILDER COMPONENT
// ==========================================

const blankRanking = () => Object.fromEntries(TIER_ORDER.map(tier => [tier, []]));

const boardStyle = `
.mf-tier {height:100%; overflow:auto; background:var(--page); color:var(--ink); font:16px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
.mf-tier * {box-sizing:border-box}
.mf-tier > div {max-width:1180px; margin:auto; padding:20px}
.mf-tier header {display:flex; gap:10px; align-items:center}
.mf-tier h1 {margin:20px 0 4px; font-size:clamp(26px,4vw,32px)}
.mf-tier p {margin:0 0 16px; color:var(--muted)}
.mf-tier button,.mf-tier input,.mf-tier select {padding:10px 12px; color:inherit; font:inherit; border:1px solid var(--line); background:var(--card); border-radius:8px}
.mf-tier button,.mf-tier select {cursor:pointer}
.mf-tier :focus-visible,.mf-tier button:hover {outline:2px solid var(--tone); outline-offset:1px}
.mf-tier button:disabled {opacity:.55;cursor:default}
.mf-tier .primary {background:#c32121; color:white; border-color:#c32121}
.mf-tier .board {display:grid; grid-template-columns:minmax(0,1.65fr) minmax(0,1fr); align-items:start; gap:18px; margin-top:18px}
.mf-tier .row {display:flex; margin-bottom:8px; border-radius:10px; background:var(--card); border:1px solid var(--line); overflow:hidden; min-height:78px}
.mf-tier .label {width:52px; flex:none; display:grid; place-items:center; color:#161616; font-size:23px; font-weight:800}
.mf-tier .placed {display:flex; flex-wrap:wrap; align-items:center; color:var(--muted); font-size:14px; padding:10px; gap:8px}
.mf-tier .placed button {display:flex; align-items:center; gap:6px; color:var(--ink); padding:6px}
.mf-tier img {height:38px; width:38px; object-fit:cover; border-radius:50%; flex:none}
.mf-tier .player {display:flex; gap:10px; align-items:center; border-bottom:1px solid var(--line); padding:10px 0; cursor:grab}
.mf-tier .player small {display:block; color:var(--muted); font-size:13px}
.mf-tier .player select {margin-left:auto;max-width:96px}
.mf-tier input {width:100%; margin-bottom:8px}
.mf-tier .pool {height:452px; overflow:auto; padding:0 4px}
@media (max-width:740px) {
  .mf-tier > div {padding:16px 14px}
  .mf-tier .board {grid-template-columns:1fr; gap:12px}
  .mf-tier .row {min-height:44px; margin-bottom:5px}
  .mf-tier .label {width:40px; font-size:18px}
  .mf-tier .pool {height:auto}
  .mf-tier .placed {padding:6px 10px}
  .mf-tier button {font-size:14px}
}
`;

export default function TierListBuilder({ drummers = [], onBack, theme }) {
  const [category, setCategory] = useState('custom');
  const [tiers, setTiers] = useState(blankRanking);
  const [query, setQuery] = useState('');
  const [sharing, setSharing] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(Boolean(getTierListIdFromUrl()));

  useEffect(() => {
    updateTierListMeta(category);
    trackTierListEvent('view', { category });
  }, [category]);

  useEffect(() => {
    const id = getTierListIdFromUrl();
    if (!id) return;
    const controller = new AbortController();
    fetch(`/api/tier-list/${id}`, {signal:controller.signal}).then(response => response.json()).then(data => {
      if (!TIER_ORDER.every(t => Array.isArray(data.tiers?.[t]))) throw Error();
      const placed = new Set();
      const next = blankRanking();
      for (const tier of TIER_ORDER) {
        for (const d of data.tiers[tier]) {
          if (Number.isInteger(d?.id) && typeof d.name === 'string' && !placed.has(d.id)) {
            next[tier].push({id:d.id,name:d.name});
            placed.add(d.id);
          }
        }
      }
      setTiers(next);
      setCategory(PRESET_CATEGORIES.find(c => c.id === data.category)?.id || 'custom');
    }).catch(() => {
      if (!controller.signal.aborted) setError('This shared ranking could not be loaded. You can start a new one.');
    }).finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const placed = new Set(Object.values(tiers).flat().map(d => d.id));
  const available = drummers.filter(d => !placed.has(d.id) && `${d.name} ${d.band}`.toLowerCase().includes(query.trim().toLowerCase()));

  function rank(id, tier) {
    const player = drummers.find(d => d.id === id);
    if (!player && tier) return;
    setTiers(previous => {
      const next = blankRanking();
      for (const key of TIER_ORDER) next[key] = previous[key].filter(d => d.id !== id);
      if (tier) next[tier].push({id,name:player.name});
      return next;
    });
    trackTierListEvent(tier ? 'drop' : 'remove', {tier, drummer_id:id});
  }

  return <main className="mf-tier" style={{
    '--page':theme.background, '--card':theme.card, '--ink':theme.text,
    '--line':theme.border, '--muted':theme.secondaryText, '--tone':theme.artistLink,
  }}>
    <style>{boardStyle}</style>
    <div>
      <header>
        <button style={{marginRight:'auto'}} onClick={onBack}>← Back to Tools</button>
        <button disabled={!placed.size} onClick={() => {setTiers(blankRanking()); setQuery(''); trackTierListEvent('reset',{category});}}>Reset</button>
        <button className="primary" disabled={!placed.size} onClick={() => setSharing(true)}>Share</button>
      </header>
      <h1>Drummer Tier List Builder</h1>
      <p>Choose a rank beside a player or drag them to a tier. Select a ranked player to remove them.</p>
      <label>Rank by <select value={category} onChange={event => setCategory(event.target.value)}>
        {PRESET_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select></label>
      {error && <p role="alert">{error}</p>}
      {loading ? <p>Loading ranking…</p> : <div className="board">
        <section aria-label="Tier rankings" aria-live="polite">
          {TIER_ORDER.map(tier => <div key={tier} className="row" data-tier={tier}
            onDragOver={event => event.preventDefault()} onDrop={event => {
              event.preventDefault();
              rank(Number(event.dataTransfer.getData('text/plain')),tier);
            }}>
            <div className="label" style={{background:TIER_CONFIG[tier].color}}>{tier}</div>
            <div className="placed">
              {!tiers[tier].length && 'Unassigned'}
              {tiers[tier].map(d => <button key={d.id} draggable onDragStart={event => event.dataTransfer.setData('text/plain',String(d.id))}
                aria-label={`Remove ${d.name} from ${tier}`} onClick={() => rank(d.id,null)}>{d.name} ×</button>)}
            </div>
          </div>)}
        </section>
        <section aria-label="Available drummers">
          <input type="search" aria-label="Find a drummer" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search drummers or bands…" />
          <div className="pool">
            {available.map(d => <div key={d.id} className="player" draggable onDragStart={e => e.dataTransfer.setData('text/plain',String(d.id))}>
              <img src={d.image} loading="lazy" alt="" draggable="false" />
              <span>{d.name}<small>{d.band}</small></span>
              <select aria-label={`Rank ${d.name}`} value="" onChange={event => rank(d.id,event.target.value)}>
                <option value="" disabled>Rank</option>
                {TIER_ORDER.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>)}
            {!available.length && <p>{!drummers.length ? 'Loading players…' : query ? 'No unranked players match.' : 'All players ranked.'}</p>}
          </div>
        </section>
      </div>}
      {sharing && <ShareModal visible onClose={() => setSharing(false)} tierData={tiers} category={category} />}
    </div>
  </main>;
}
const styles = StyleSheet.create({
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    backgroundColor: colors.bg.secondary,
    borderRadius: 12,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: colors.border.default,
  },
  modalTitle: {
    color: colors.text.primary,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: colors.brand.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 8,
    marginBottom: spacing.lg,
  },
  primaryButtonText: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    textAlign: 'center',
  },
  shareUrlContainer: {
    marginBottom: spacing.lg,
  },
  shareUrlLabel: {
    color: colors.text.secondary,
    fontSize: fontSize.sm,
    marginBottom: spacing.xs,
  },
  shareUrlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.elevated,
    borderRadius: 8,
    overflow: 'hidden',
  },
  shareUrl: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.sm,
    padding: spacing.sm,
  },
  copyButton: {
    padding: spacing.sm,
    backgroundColor: colors.bg.primary,
  },
  copyButtonText: {
    fontSize: fontSize.lg,
  },
  shareButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
    flexWrap: 'wrap',
  },
  shareButton: {
    flex: 1,
    minWidth: 120,
    backgroundColor: colors.bg.elevated,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border.default,
  },
  shareButtonText: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    textAlign: 'center',
  },
  closeButton: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  closeButtonText: {
    color: colors.text.secondary,
    fontSize: fontSize.md,
  },
});
