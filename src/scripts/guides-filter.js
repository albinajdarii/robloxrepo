const search = document.querySelector('#guide-search');
const grid = document.querySelector('#guide-grid');
const results = document.querySelector('#guide-results');
const emptyState = document.querySelector('#guide-empty');
const filterButtons = [...document.querySelectorAll('[data-filter]')];

if (search && grid && results && emptyState) {
  const cards = [...grid.querySelectorAll('.guide-card')];
  let activeFilter = 'all';

  const applyFilters = () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;

    for (const card of cards) {
      const categoryMatches = activeFilter === 'all' || card.dataset.category === activeFilter;
      const textMatches = !query || card.textContent.toLowerCase().includes(query);
      const show = categoryMatches && textMatches;
      card.hidden = !show;
      if (show) visible += 1;
    }

    results.textContent = visible + (visible === 1 ? ' guide' : ' guides');
    emptyState.hidden = visible !== 0;
  };

  search.addEventListener('input', applyFilters);
  for (const button of filterButtons) {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter || 'all';
      for (const item of filterButtons) item.setAttribute('aria-pressed', String(item === button));
      applyFilters();
    });
  }
}
