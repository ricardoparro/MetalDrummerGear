// Match the React app's preference before first paint.
const themeKey = 'metalforge-theme-preference';
const system = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  let theme;
  try { theme = localStorage.getItem(themeKey); } catch {}
  document.documentElement.dataset.theme = ['light', 'dark'].includes(theme)
    ? theme : system.matches ? 'dark' : 'light';
}
applyTheme();

document.addEventListener('DOMContentLoaded', () => {
  const theme = document.querySelector('#theme');
  function labelTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    theme.textContent = dark ? '☀️' : '🌙';
    theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  theme.hidden = false;
  labelTheme();
  theme.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(themeKey, next); } catch {}
    labelTheme();
  });
  const refresh = () => { applyTheme(); labelTheme(); };
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', refresh);
  system.addEventListener('change', refresh);

  const menu = document.querySelector('#menu');
  menu.hidden = false;
  const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
  menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });

  setupNewsletter();

  // Search terms stay in the browser. The full catalog is available without JS.
  const filters = document.querySelector('.filters');
  if (!filters) return;
  const toggle = document.querySelector('#toggle-filters');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Hide Filters' : 'Show Filters';
  });
  const search = document.querySelector('#search');
  const strings = document.querySelector('#strings');
  const sort = document.querySelector('#sort');
  const clear = document.querySelector('#clear');
  const statusLine = document.querySelector('[role=status]');
  const container = document.querySelector('.cards');
  const cards = [...container.children];
  const genres = [...document.querySelectorAll('.chips button')];
  const fold = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  // Freeze each original haystack before adding a visible match. A previous
  // result must never make a subsequent search match the label itself.
  const entries = cards.map(card => {
    const keywords = card.dataset.keywords;
    const text = fold(card.textContent + ' ' + keywords);
    const genre = card.querySelector('em');
    const tags = genre.textContent.split(' / ');
    const hint = document.createElement('small');
    hint.className = 'rig-match';
    hint.hidden = true;
    genre.after(hint);
    let fields = [];
    try {
      // Slice before folding. Normalization can change character offsets.
      const spans = JSON.parse(card.dataset.rigSpans || '[]');
      fields = spans.map(([start, end, label]) => {
        if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 ||
            start >= end || end > keywords.length || typeof label !== 'string') {
          throw new Error('Invalid gear span');
        }
        return { text: fold(keywords.slice(start, end)), label };
      });
    } catch {
      // An older card can still be searched without a hint.
    }
    return { card, text, tags, fields, hint };
  });
  function matchLabel(text, fields, term, at) {
    // A conservative cue only. Ambiguous, numeric and partial matches
    // retain the same search results without singling out one setup.
    if (term.length < 3 || !/\p{L}/u.test(term) || text.indexOf(term, at + 1) !== -1) return '';
    const field = fields.find(f => f.text.includes(term));
    if (!field) return '';
    const inside = /[\p{L}\p{N}_+#-]/u;
    if (inside.test(text.charAt(at - 1)) || inside.test(text.charAt(at + term.length))) return '';
    return 'Match in ' + field.label;
  }
  let selected = '';
  function filter() {
    const term = fold(search.value);
    let count = 0;
    for (const { card, text, tags, fields, hint } of entries) {
      const at = text.indexOf(term);
      const match = at !== -1;
      card.hidden = !match || !!(strings.value && card.dataset.strings !== strings.value)
        || !!(selected && !tags.includes(selected));
      const label = card.hidden ? '' : matchLabel(text, fields, term, at);
      hint.hidden = !label;
      if (hint.textContent !== label) hint.textContent = label;
      if (!card.hidden) count++;
    }
    for (const chip of genres) chip.setAttribute('aria-pressed', String(chip.textContent === selected));
    statusLine.textContent = count ? `Showing ${count} guitarist${count === 1 ? '' : 's'}` : 'No guitarists found.';
    clear.hidden = !term && !strings.value && !selected;
  }
  function reorder() {
    const selector = sort.value === 'band' ? '.band' : 'h2';
    const title = card => card.querySelector(selector).textContent;
    const direction = sort.value === 'za' ? -1 : 1;
    container.append(...cards.slice().sort((a,b) => direction * title(a).localeCompare(title(b), 'en')));
  }
  search.addEventListener('input', filter);
  strings.addEventListener('change', filter);
  sort.addEventListener('change', reorder);
  for (const chip of genres) chip.addEventListener('click', () => {
    selected = chip.textContent === selected ? '' : chip.textContent;
    filter();
  });
  clear.addEventListener('click', () => {
    selected = search.value = strings.value = '';
    filter();
    search.focus();
  });
  filters.hidden = false;
  window.addEventListener('pageshow', () => { reorder(); filter(); });
  filter();
  if (location.hash === '#search') search.focus();
});

function setupNewsletter() {
  const form = document.querySelector('#newsletter form');
  if (!form) return;
  const key = 'metalforge_newsletter_guitar_saved_v1';
  const result = document.querySelector('.signup-result');
  const email = form.querySelector('[type=email]');
  const consent = form.querySelector('[type=checkbox]');
  const submit = form.querySelector('button');
  try {
    if (localStorage.getItem(key) === 'true') {
      result.textContent = '✓ You’re on the list for Behind the Riff.';
      return;
    }
  } catch {}
  form.hidden = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled || !consent.checked || !form.reportValidity()) return;
    const source = form.dataset.source;
    result.textContent = '';
    submit.disabled = email.disabled = consent.disabled = true;
    submit.textContent = 'Subscribing…';
    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.value, instrument: 'guitar', source, gdprConsent: true }),
      });
      const data = await response.json();
      if (!response.ok || !data.success || data.instrument !== 'guitar') {
        result.textContent = data.error || 'Unable to subscribe. Please try again.';
        return;
      }
      form.reset();
      form.hidden = true;
      result.textContent = data.message;
      try { localStorage.setItem(key, 'true'); } catch {}
      window.gtag?.('event', 'newsletter_subscribe', { instrument: 'guitar', method: source });
    } catch {
      result.textContent = 'Unable to confirm your signup. Please try again.';
    } finally {
      submit.disabled = email.disabled = consent.disabled = false;
      submit.textContent = 'Subscribe';
    }
  });
}
