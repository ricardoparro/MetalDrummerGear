// The full directory and comparison work without JS. Keep search terms local.
const filters = document.querySelector('.filters');
if (filters) {
  const search = filters.querySelector('input');
  const strings = filters.querySelector('select');
  const statusLine = document.querySelector('[role=status]');
  const cards = [...document.querySelectorAll('.card[data-strings]')];
  const fold = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  function filter() {
    const term = fold(search.value);
    let count = 0;
    for (const card of cards) {
      card.hidden = !fold(card.textContent).includes(term) || !!(strings.value && card.dataset.strings !== strings.value);
      if (!card.hidden) count++;
    }
    statusLine.hidden = !term && !strings.value;
    statusLine.textContent = count ? count + (count === 1 ? ' guitarist' : ' guitarists') : 'No matches. Try another name or select all strings.';
  }
  filters.hidden = false;
  search.addEventListener('input', filter);
  strings.addEventListener('change', filter);
  window.addEventListener('pageshow', filter);
  filter();
}
